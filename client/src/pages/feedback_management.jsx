import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const ManageFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const navigate = useNavigate();
  const [message, setMessage] = useState({ text: "", type: "" });
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false,
  });

  const loadScript = (src) => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }

      const script = document.createElement("script");
      script.src = src;

      const timeout = setTimeout(() => {
        reject(new Error(t("feedback.scriptLoadTimeout", { src })));
        document.head.removeChild(script);
      }, 15000);

      script.onload = () => {
        clearTimeout(timeout);
        resolve();
      };
      script.onerror = () => {
        clearTimeout(timeout);
        reject(new Error(t("feedback.scriptLoadFailed", { src })));
        document.head.removeChild(script);
      };

      document.head.appendChild(script);
    });
  };

  useEffect(() => {
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }

        const script = document.createElement("script");
        script.src = src;

        const timeout = setTimeout(() => {
          reject(new Error(t("feedback.scriptLoadTimeout", { src })));
          document.head.removeChild(script);
        }, 15000);

        script.onload = () => {
          clearTimeout(timeout);
          resolve();
        };
        script.onerror = () => {
          clearTimeout(timeout);
          reject(new Error(t("feedback.scriptLoadFailed", { src })));
          document.head.removeChild(script);
        };

        document.head.appendChild(script);
      });
    };

    const preloadLibraries = async () => {
      try {
        await Promise.all([
          loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"),
          loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"),
        ]);
        console.log(t("feedback.pdfLibsPreloaded"));
      } catch (err) {
        console.warn(t("feedback.pdfLibsPreloadFailed"), err.message);
      }
    };

    const fetchFeedbacks = async () => {
      try {
        const res = await api.get("/feedback_management");
        setFeedbacks(res.data);
      } catch (err) {
        console.error(t("feedback.errorFetchingFeedbacks"), err);
        setMessage({ text: t("feedback.failedLoadFeedbacks"), type: "error" });
      }
    };

    preloadLibraries();
    fetchFeedbacks();
  }, [t]);

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return isNaN(date) ? dateString : date.toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  const exportToExcel = async () => {
    if (!feedbacks.length) {
      setMessage({ text: t("feedback.noDataToExport"), type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, excel: true }));

    try {
      await loadScript(
        "https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js"
      );

      if (!window.XLSX) {
        throw new Error(t("feedback.excelLibNotLoaded"));
      }

      const worksheet = window.XLSX.utils.json_to_sheet(
        feedbacks.map((feedback, index) => ({
          "#": index + 1,
          [t("feedback.id")]: feedback.feedback_id,
          [t("feedback.user")]: feedback.user_name,
          [t("feedback.tourPackageName")]: feedback.bookable_name,
          [t("feedback.bookableType")]: feedback.bookable_type,
          [t("feedback.rating")]: feedback.rating,
          [t("feedback.comment")]:
          ID: feedback.feedback_id,
          User: feedback.user_name,
          "Tour/Package": feedback.bookable_name,
          Type: feedback.bookable_type,
          Rating: feedback.rating,
          Comment:
            feedback.comment.length > 300
              ? feedback.comment.substring(0, 300) + "..."
              : feedback.comment,
          [t("feedback.date")]: formatDate(feedback.rating_date),
          [t("feedback.status")]:
            feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1),
          [t("feedback.managedBy")]: feedback.admin_name || "-",
        }))
      );

      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        t("feedback.feedbacks")
      );
      window.XLSX.writeFile(workbook, `${t("feedback.feedbackRecords")}.xlsx`, {
        compression: true,
      });
    } catch (err) {
      console.error(t("feedback.excelExportError"), err);
      setMessage({
        text: `${t("feedback.failedToExportExcel")}: ${err.message}`,
        type: "error",
      });
    } finally {
      setExportLoading((prev) => ({ ...prev, excel: false }));
    }
  };

  const exportToPDFWithRetry = async (retries = 2) => {
    try {
      await exportToPDF();
    } catch (error) {
      if (retries > 0) {
        console.log(t("feedback.retryingPDFExport", { retries }));
        await new Promise((resolve) => setTimeout(resolve, 1000));
        await exportToPDFWithRetry(retries - 1);
      } else {
        throw error;
      }
    }
  };

  const exportToPDF = async () => {
    if (!feedbacks.length) {
      setMessage({ text: t("feedback.noDataToExport"), type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, pdf: true }));

    try {
      await Promise.all([
        loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
        ),
        loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"
        ),
      ]);

      if (!window.jspdf || !window.jspdf.jsPDF) {
        throw new Error(t("feedback.pdfLibNotInitialized"));
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
      });

      const title = t("feedback.feedbackRecords");
      const headers = [
        "#",
        t("feedback.id"),
        t("feedback.user"),
        t("feedback.tourPackageName"),
        t("feedback.bookableType"),
        t("feedback.rating"),
        t("feedback.comment"),
        t("feedback.date"),
        t("feedback.status"),
        t("feedback.managedBy"),
      ];

      const data = feedbacks.map((feedback, index) => [
        index + 1,
        feedback.feedback_id,
        feedback.user_name,
        feedback.bookable_name,
        feedback.bookable_type,
        feedback.rating,
        feedback.comment.length > 100
          ? feedback.comment.substring(0, 100) + "..."
          : feedback.comment,
        formatDate(feedback.rating_date),
        feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1),
        feedback.admin_name || "-",
      ]);

      doc.text(title, 14, 15);

      const itemsPerPage = 40;
      if (data.length > itemsPerPage) {
        for (let i = 0; i < data.length; i += itemsPerPage) {
          if (i > 0) doc.addPage();
          doc.autoTable({
            head: [headers],
            body: data.slice(i, i + itemsPerPage),
            startY: i === 0 ? 20 : 15,
            theme: "grid",
            headStyles: {
              fillColor: [41, 128, 185],
              textColor: 255,
              fontStyle: "bold",
            },
            alternateRowStyles: {
              fillColor: [245, 245, 245],
            },
            columnStyles: {
              6: { cellWidth: "auto", minCellHeight: 10 },
            },
            margin: { top: 20 },
            styles: {
              fontSize: 8,
              cellPadding: 2,
              overflow: "linebreak",
            },
          });
        }
      } else {
        doc.autoTable({
          head: [headers],
          body: data,
          startY: 20,
          theme: "grid",
          headStyles: {
            fillColor: [41, 128, 185],
            textColor: 255,
            fontStyle: "bold",
          },
          alternateRowStyles: {
            fillColor: [245, 245, 245],
          },
          columnStyles: {
            6: { cellWidth: "auto", minCellHeight: 10 },
          },
          margin: { top: 20 },
          styles: {
            fontSize: 8,
            cellPadding: 2,
            overflow: "linebreak",
          },
        });
      }

      doc.save(`${t("feedback.feedbackRecords")}.pdf`);
    } catch (err) {
      console.error(t("feedback.pdfExportError"), err);
      setMessage({
        text: `${t("feedback.failedToExportPDF")}: ${err.message}`,
        type: "error",
      });
      throw err;
    } finally {
      setExportLoading((prev) => ({ ...prev, pdf: false }));
    }
  };

  const printTable = () => {
    if (!feedbacks.length) {
      setMessage({ text: t("feedback.noDataToPrint"), type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, print: true }));

    try {
      const printWindow = window.open("", "_blank");
      const title = t("feedback.feedbackRecords");

      const htmlContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>${title}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { color: #333; text-align: center; margin-bottom: 20px; }
              table { width: 100%; border-collapse: collapse; margin-top: 10px; }
              th { background-color: #2980b9; color: white; padding: 10px; text-align: left; }
              td { padding: 8px 10px; border: 1px solid #ddd; }
              tr:nth-child(even) { background-color: #f8f9fa; }
              .status-approved { color: #0f5132; font-weight: bold; }
              .status-rejected { color: #842029; font-weight: bold; }
              .status-pending { color: #664d03; font-weight: bold; }
              @media print {
                @page { size: landscape; margin: 10mm; }
                body { margin: 0; font-size: 12px; }
                .no-print { display: none !important; }
                table { width: 100% !important; }
                th, td { padding: 6px 8px; }
              }
            </style>
          </head>
          <body>
            <h1>${title}</h1>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>ID</th>
                  <th>User</th>
                  <th>Tour/Package</th>
                  <th>Type</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Managed By</th>
                </tr>
              </thead>
              <tbody>
                ${feedbacks
                  .map(
                    (feedback, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${feedback.feedback_id}</td>
                    <td>${feedback.user_name}</td>
                    <td>${feedback.bookable_name}</td>
                    <td>${feedback.bookable_type}</td>
                    <td>${feedback.rating}</td>
                    <td>${feedback.comment}</td>
                    <td>${formatDate(feedback.rating_date)}</td>
                    <td class="status-${feedback.status}">
                      ${
                        feedback.status.charAt(0).toUpperCase() +
                        feedback.status.slice(1)
                      }
                    </td>
                    <td>${feedback.admin_name || "-"}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
            <div class="no-print" style="margin-top: 30px; text-align: center;">
              <button onclick="window.print()" style="
                padding: 8px 20px;
                background: #2980b9;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                transition: background 0.2s;
              ">
                ${t("feedback.print")}
              </button>
              <button onclick="window.close()" style="
                padding: 8px 20px;
                background: #dc3545;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                margin-left: 15px;
                transition: background 0.2s;
              ">
                ${t("feedback.close")}
              </button>
            </div>
            <script>
              window.onload = function() {
                setTimeout(() => {
                  window.print();
                }, 300);
              };
            </script>
          </body>
        </html>
      `;

      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.close();
    } catch (err) {
      console.error(t("feedback.printError"), err);
      setMessage({ text: t("feedback.failedOpenPrintWindow"), type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, print: false }));
    }
  };

  const handleStatusUpdate = async (feedbackId, newStatus) => {
    try {
      const res = await api.post("/feedback_manage", {
        feedback_id: feedbackId,
        status: newStatus,
        update_status: true,
      });

      if (res.data.success) {
        setFeedbacks((prev) =>
          prev.map((f) =>
            f.feedback_id === feedbackId
              ? {
                  ...f,
                  status: newStatus,
                  admin_id: res.data.admin_id,
                  admin_name: res.data.admin_name,
                }
              : f
          )
        );
        setMessage({
          text: t("feedback.statusUpdatedSuccess"),
          type: "success",
        });
      } else {
        setMessage({
          text: res.data.message || t("feedback.errorUpdatingStatus"),
          type: "error",
        });
      }
    } catch (err) {
      console.error(t("feedback.errorUpdatingFeedback"), err);
      setMessage({ text: t("feedback.failedUpdateStatus"), type: "error" });
    }
  };

  const handleDelete = async (feedbackId) => {
    if (!window.confirm(t("feedback.confirmDeleteFeedback"))) return;

    try {
      const res = await api.post("/feedback_manage", {
        feedback_id: feedbackId,
        delete_feedback: true,
      });

      if (res.data.success) {
        setFeedbacks((prev) =>
          prev.filter((f) => f.feedback_id !== feedbackId)
        );
        setMessage({
          text: t("feedback.feedbackDeletedSuccess"),
          type: "success",
        });
      } else {
        setMessage({
          text: t("feedback.errorDeletingFeedback"),
          type: "error",
        });
      }
    } catch (err) {
      console.error(t("feedback.errorDeletingFeedback"), err);
      setMessage({ text: t("feedback.failedDeleteFeedback"), type: "error" });
    }
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif" }}>
      {/* Back Button - Same style as other management pages */}
      <button
        onClick={() => navigate(-1)}
        style={{
          background: "#f8f9fa",
          border: "1px solid #dee2e6",
          cursor: "pointer",
          fontSize: "14px",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          color: "#333",
          padding: "8px 15px",
          borderRadius: "5px",
          marginBottom: "15px",
          transition: "all 0.2s",
          ":hover": {
            backgroundColor: "#e9ecef",
            borderColor: "#ced4da",
          },
        }}
      >
        ← {t("feedback.back")}
      </button>

      <div style={{ marginBottom: "20px" }}>
        <h2
          style={{
            fontSize: "24px",
            margin: 0,
            marginBottom: "10px",
            color: "#333",
          }}
        >
          📝 {t("feedback.manageFeedback")}
        </h2>
        <div
          style={{
            display: "flex",
            gap: "5px",
            marginBottom: "10px",
            marginTop: "20px",
          }}
        >
          {[
            {
              label: exportLoading.excel
                ? t("feedback.exporting")
                : t("feedback.exportToExcel"),
              onClick: exportToExcel,
              disabled: feedbacks.length === 0 || exportLoading.excel,
            },
            {
              label: exportLoading.pdf
                ? t("feedback.exporting")
                : t("feedback.exportToPDF"),
              onClick: exportToPDFWithRetry,
              disabled: feedbacks.length === 0 || exportLoading.pdf,
            },
            {
              label: exportLoading.print
                ? t("feedback.preparing")
                : t("feedback.print"),
              onClick: printTable,
              disabled: feedbacks.length === 0 || exportLoading.print,
            },
          ].map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
              disabled={btn.disabled}
              style={{
                padding: "8px 16px",
                backgroundColor: "#2c3e50",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: btn.disabled ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                transition: "background-color 0.2s",
                opacity: btn.disabled ? 0.7 : 1,
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {message.text && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1050,
            maxWidth: "600px",
            width: "calc(100% - 40px)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "8px",
              padding: "12px 16px",
              fontSize: "16px",
              fontWeight: "500",
              boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
              backgroundColor:
                message.type === "success"
                  ? "#d1e7dd"
                  : message.type === "error"
                  ? "#f8d7da"
                  : "#fff3cd",
              color:
                message.type === "success"
                  ? "#0f5132"
                  : message.type === "error"
                  ? "#842029"
                  : "#664d03",
              border: `1px solid ${
                message.type === "success"
                  ? "#badbcc"
                  : message.type === "error"
                  ? "#f5c2c7"
                  : "#ffecb5"
              }`,
            }}
          >
            <svg width="20" height="20" role="img" aria-label="icon">
              {message.type === "success" ? (
                <path
                  fill="currentColor"
                  d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"
                />
              ) : message.type === "error" ? (
                <path
                  fill="currentColor"
                  d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
                />
              ) : (
                <path
                  fill="currentColor"
                  d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
                />
              )}
            </svg>
            <span>{message.text}</span>
          </div>
        </div>
      )}

      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
        <table className="w-full text-sm text-left table-auto">
          <thead className="bg-blue-800 text-white">
            <tr>
              {[
                "#",
                t("feedback.id"),
                t("feedback.user"),
                t("feedback.tourPackageName"),
                t("feedback.bookableType"),
                t("feedback.rating"),
                t("feedback.comment"),
                t("feedback.date"),
                t("feedback.status"),
                t("feedback.managedBy"),
                t("feedback.actions"),
              ].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {feedbacks.length > 0 ? (
              feedbacks.map((fb, index) => (
                <tr
                  key={fb.feedback_id}
                  className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{fb.feedback_id}</td>
                  <td className="px-4 py-3">{fb.user_name}</td>
                  <td className="px-4 py-3">{fb.bookable_name}</td>
                  <td className="px-4 py-3">{fb.bookable_type}</td>
                  <td className="px-4 py-3">{fb.rating}</td>
                  <td className="px-4 py-3">{fb.comment}</td>
                  <td className="px-4 py-3">{formatDate(fb.rating_date)}</td>
                  <td
                    className={`px-4 py-3 font-bold rounded-md ${
                      fb.status === "approved"
                        ? "text-green-700"
                        : fb.status === "rejected"
                        ? "text-red-600"
                        : "text-gray-700"
                    }`}
                  >
                    {fb.status.charAt(0).toUpperCase() + fb.status.slice(1)}
                  </td>
                  <td className="px-4 py-3">{fb.admin_name || "-"}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-between gap-2 w-44">
                      {fb.status === "pending" ? (
                        <select
                          defaultValue=""
                          onChange={(e) =>
                            handleStatusUpdate(fb.feedback_id, e.target.value)
                          }
                          className="px-2 py-1 border border-gray-300 rounded-md font-medium bg-white cursor-pointer text-sm w-24"
                        >
                          <option value="" disabled>
                            {t("feedback.pending")}
                          </option>
                          <option value="approved">
                            {t("feedback.approved")}
                          </option>
                          <option value="rejected">
                            {t("feedback.rejected")}
                          </option>
                        </select>
                      ) : (
                        <span className="text-green-700 font-bold text-sm w-24">
                          {t("feedback.successful")}
                        </span>
                      )}

                      <button
                        onClick={() => handleDelete(fb.feedback_id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md font-medium transition w-16 cursor-pointer"
                      >
                        {t("feedback.delete")}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="11"
                  className="text-center px-4 py-5 text-gray-500"
                >
                  {t("feedback.noFeedbackAvailable")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageFeedback;