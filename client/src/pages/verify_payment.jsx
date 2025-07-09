import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const VerifyPayment = () => {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false,
  });
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [formData, setFormData] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(false);

  const loadScript = (src) => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(script[src="${src}"])) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  };

  const exportToExcel = async () => {
    if (!payments.length) {
      setMessage({ text: t("verifyPayment.noData"), type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, excel: true }));

    try {
      await loadScript(
        "https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js"
      );

      const worksheet = window.XLSX.utils.json_to_sheet(
        payments.map((payment, index) => ({
          "#": index + 1,
          [t("verifyPayment.paymentId")]: payment.payment_id,
          [t("verifyPayment.user")]: payment.user_name || "-",
          [t("verifyPayment.bookingId")]: payment.booking_id || "-",
          [t("verifyPayment.resourceName")]: payment.bookable_name || "-",
          [t("verifyPayment.type")]:
            payment.bookable_type === "tour"
              ? t("verifyPayment.tour")
              : t("verifyPayment.package"),
          [t("verifyPayment.amount")]: `RM ${
            payment.amount ? parseFloat(payment.amount).toFixed(2) : "0.00"
          }`,
          [t("verifyPayment.status")]:
            payment.status === "paid"
              ? t("verifyPayment.paid")
              : payment.status === "failed"
              ? t("verifyPayment.failed")
              : t("verifyPayment.pending"),
          [t("verifyPayment.transactionDate")]: formatDate(
            payment.transaction_date
          ),
          [t("verifyPayment.paymentProof")]: payment.payment_proof || "-",
          [t("verifyPayment.managedBy")]: payment.admin_name || "-",
        }))
      );

      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        t("verifyPayment.payments")
      );
      window.XLSX.writeFile(workbook, `${t("verifyPayment.payments")}`.xlsx, {
        compression: true,
      });
    } catch{
      setMessage({ text: t("verifyPayment.exportExcelError"), type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, excel: false }));
    }
  };

  const exportToPDF = async () => {
    if (!payments.length) {
      setMessage({ text: t("verifyPayment.noData"), type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, pdf: true }));

    try {
      const loadWithRetry = async (url, retries = 3) => {
        for (let i = 0; i < retries; i++) {
          try {
            await loadScript(url);
            return;
          } catch (err) {
            if (i === retries - 1) throw err;
            await new Promise((resolve) => setTimeout(resolve, 1000));
          }
        }
      };
      await Promise.race([
        Promise.all([
          loadWithRetry(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
          ),
          loadWithRetry(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"
          ),
        ]),
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new Error(t("verifyPayment.pdfTimeout"))),
            15000
          )
        ),
      ]);

      if (!window.jspdf?.jsPDF) {
        throw new Error(t("verifyPayment.pdfInitError"));
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        compress: true,
      });

      doc.setProperties({
        title: t("verifyPayment.paymentRecords"),
        subject: t("verifyPayment.paymentRecordsSubject"),
        author: t("verifyPayment.appName"),
        keywords: t("verifyPayment.pdfKeywords"),
        creator: t("verifyPayment.appName"),
      });

      const title = t("verifyPayment.paymentRecords");
      const headers = [
        "#",
        t("verifyPayment.paymentId"),
        t("verifyPayment.user"),
        t("verifyPayment.bookingId"),
        t("verifyPayment.resourceName"),
        t("verifyPayment.type"),
        t("verifyPayment.amount"),
        t("verifyPayment.status"),
        t("verifyPayment.transactionDate"),
        t("verifyPayment.paymentProof"),
        t("verifyPayment.managedBy"),
      ];
      const data = payments
        .map((payment, index) => {
          try {
            return [
              index + 1,
              payment.payment_id || "-",
              payment.user_name || "-",
              payment.booking_id || "-",
              payment.bookable_name || "-",
              payment.bookable_type === "tour"
                ? t("verifyPayment.tour")
                : t("verifyPayment.package"),
              `RM ${
                payment.amount ? parseFloat(payment.amount).toFixed(2) : "0.00"
              }`,
              payment.status === "paid"
                ? t("verifyPayment.paid")
                : payment.status === "failed"
                ? t("verifyPayment.failed")
                : t("verifyPayment.pending"),
              payment.transaction_date
                ? formatDate(payment.transaction_date)
                : "-",
              payment.payment_proof || "-",
              payment.admin_name || "-",
            ];
          } catch (err) {
            console.error("Error processing payment:", payment, err);
            return Array(headers.length).fill(t("verifyPayment.error"));
          }
        })
        .filter((row) => !row.includes(t("verifyPayment.error")));

      doc.setFontSize(16);
      doc.text(title, 14, 15);
      doc.setFontSize(10);
      doc.text(
        `${t("verifyPayment.page")} 1`,
        doc.internal.pageSize.width - 20,
        15
      );

      const tableConfig = {
        head: [headers],
        startY: 20,
        theme: "grid",
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: "bold",
          fontSize: 9,
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        margin: { top: 20 },
        styles: {
          fontSize: 8,
          cellPadding: 2,
          overflow: "linebreak",
          minCellHeight: 8,
        },
        columnStyles: {
          0: { cellWidth: 8 },
          1: { cellWidth: 25 },
          2: { cellWidth: 20 },
          3: { cellWidth: 20 },
          4: { cellWidth: 15 },
          5: { cellWidth: 15 },
          6: { cellWidth: 15 },
          7: { cellWidth: 20 },
          8: { cellWidth: 30 },
          9: { cellWidth: 20 },
        },
      };

      const itemsPerPage = 40;
      let pageNumber = 1;

      if (data.length > itemsPerPage) {
        for (let i = 0; i < data.length; i += itemsPerPage) {
          if (i > 0) {
            doc.addPage();
            pageNumber++;
            doc.text(
              `${t("verifyPayment.page")} ${pageNumber}`,
              doc.internal.pageSize.width - 20,
              15
            );
          }

          const pageData = data.slice(i, i + itemsPerPage);

          doc.autoTable({
            ...tableConfig,
            body: pageData,
            didDrawPage: (data) => {
              doc.setFontSize(8);
              doc.text(
                `${t("verifyPayment.page")} ${pageNumber} ${t(
                  "verifyPayment.of"
                )} ${Math.ceil(data.length / itemsPerPage)}`,
                data.settings.margin.left,
                doc.internal.pageSize.height - 10
              );
            },
          });

          if (i + itemsPerPage < data.length) {
            await new Promise((resolve) => setTimeout(resolve, 50));
          }
        }
      } else {
        doc.autoTable({
          ...tableConfig,
          body: data,
          didDrawPage: (data) => {
            doc.setFontSize(8);
            doc.text(
              `${t("verifyPayment.page")} 1 ${t("verifyPayment.of")} 1`,
              data.settings.margin.left,
              doc.internal.pageSize.height - 10
            );
          },
        });
      }

      doc.save(`${t("verifyPayment.paymentRecords")}.pdf`);

      setMessage({
        type: "success",
      });
    } catch (err) {
      console.error("PDF export error:", {
        error: err,
        paymentsCount: payments.length,
        timestamp: new Date().toISOString(),
      });

      setMessage({
        text: err?.message
          ? `${t("verifyPayment.exportPDFError")}: ${err.message}`
          : `${t("verifyPayment.exportPDFError")}`,
        type: "error",
      });
    } finally {
      setExportLoading((prev) => ({ ...prev, pdf: false }));
    }
  };

  const printTable = () => {
    if (!payments.length) {
      setMessage({ text: t("verifyPayment.noDataPrint"), type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, print: true }));

    try {
      const printWindow = window.open("", "_blank");
      const title = t("verifyPayment.paymentRecords");

      const htmlContent = `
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
                  <th>${t("verifyPayment.paymentId")}</th>
                  <th>${t("verifyPayment.user")}</th>
                  <th>${t("verifyPayment.bookingid")}</th>
                  <th>${t("verifyPayment.resourceName")}</th>
                  <th>${t("verifyPayment.type")}</th>
                  <th>${t("verifyPayment.amount")}</th>
                  <th>${t("verifyPayment.status")}</th>
                  <th>${t("verifyPayment.transactionDate")}</th>
                  <th>${t("verifyPayment.paymentProof")}</th>
                  <th>${t("verifyPayment.managedBy")}</th>
                </tr>
              </thead>
              <tbody>
                ${payments
                  .map(
                    (payment, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${payment.payment_id}</td>
                    <td>${payment.user_name || "-"}</td>
                    <td>${payment.bookable_name || "-"}</td>
                    <td>${
                      payment.bookable_type === "tour"
                        ? t("verifyPayment.tour")
                        : t("verifyPayment.package")
                    }</td>
                    <td>RM ${
                      payment.amount
                        ? parseFloat(payment.amount).toFixed(2)
                        : "0.00"
                    }</td>
                    <td>${
                      payment.status === "paid"
                        ? t("verifyPayment.paid")
                        : payment.status === "failed"
                        ? t("verifyPayment.failed")
                        : t("verifyPayment.pending")
                    }</td>
                    <td>${formatDate(payment.transaction_date)}</td>
                    <td>${payment.payment_proof || "-"}</td>
                    <td>${payment.admin_name || "-"}</td>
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
                ${t("verifyPayment.print")}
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
                ${t("verifyPayment.close")}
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
      console.error("Print error:", err);
      setMessage({ text: t("verifyPayment.printError"), type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, print: false }));
    }
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [message.text]);

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      try {
        const res = await api.get("/verify_payment");
        setPayments(res.data);
      } catch {
        setMessage({ text: t("verifyPayment.loadError"), type: "error" });
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, [t]);

  const fetchFormData = async (payment) => {
    setSummaryLoading(true);
    try {
      const keysToTry = [
        `payment_${payment.booking_id}_data`, // First try with booking_id
        `payment_${payment.payment_id}_data`, // Then with payment_id
        `paymentData_${payment.payment_id}`, // Legacy format
      ];

      for (const key of keysToTry) {
        const storedData = localStorage.getItem(key);
        if (storedData) {
          setFormData(JSON.parse(storedData));
          return;
        }
      }

      const response = await api.get(`/payment_confirmation`, {
        params: {
          payment_id: payment.payment_id,
          booking_id: payment.booking_id,
        },
      });
      setFormData(response.data);
    } catch (error) {
      console.error("Error loading payment data:", error);
      setMessage({
        text: t("verifyPayment.bookingDetailsError"),
        type: "error",
      });
    } finally {
      setSummaryLoading(false);
    }
  };
  const handleShowSummary = async (payment) => {
    if (!payment?.payment_id) {
      setMessage({ text: t("verifyPayment.invalidPayment"), type: "error" });
      return;
    }

    setSelectedPayment(payment);
    await fetchFormData(payment); // Pass the full payment object
    setShowSummary(true);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Update payment status
  const updateStatus = async (payment_id, status) => {
    try {
      const res = await api.post("/verify_payment", { payment_id, status });
      if (res.data.message) {
        setMessage({ text: res.data.message, type: "success" });
        setPayments((prev) =>
          prev.map((p) => (p.payment_id === payment_id ? { ...p, status } : p))
        );
      } else {
        setMessage({
          text: t("verifyPayment.statusUpdateError"),
          type: "error",
        });
      }
    } catch (err) {
      setMessage({
        text:
          err.response?.data?.message || t("verifyPayment.statusUpdateFailed"),
        type: "error",
      });
    }
  };

  const handleDelete = async (paymentId) => {
    if (!window.confirm(t("verifyPayment.deleteConfirm"))) return;

    try {
      const res = await api.post("/verify_payment/delete", {
        payment_id: paymentId,
      });

      if (res.data.success) {
        setPayments((prev) => prev.filter((p) => p.payment_id !== paymentId));
        setMessage({ text: res.data.message, type: "success" });
      } else {
        setMessage({ text: t("verifyPayment.deleteError"), type: "error" });
      }
    } catch (err) {
      console.error("Error deleting payment:", err);
      setMessage({ text: t("verifyPayment.deleteFailed"), type: "error" });
    }
  };

  const BookingSummaryPopup = ({ payment, formData, onClose, loading }) => {
    if (!payment) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">
              {t("verifyPayment.bookingSummary")}
            </h3>{" "}
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8">
              {t("verifyPayment.loadingDetails")}
            </div>
          ) : !formData ? (
            <div className="text-center py-8 text-red-500">
              <p>⚠ {t("verifyPayment.detailsNotFound")}</p>
              <p className="text-sm mt-2">
                {t("verifyPayment.detailsNotFoundHint")}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Payment Status */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-blue-800">
                      {t("verifyPayment.paymentStatus")}
                    </h4>
                    <span
                      className={`inline-block mt-1 px-2 py-1 rounded text-xs font-medium ${
                        payment.status === "paid"
                          ? "bg-green-100 text-green-800"
                          : payment.status === "failed"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {payment.status === "paid"
                        ? t("verifyPayment.paid")
                        : payment.status === "failed"
                        ? t("verifyPayment.failed")
                        : t("verifyPayment.pending")}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">
                      {t("verifyPayment.paymentId")}
                    </p>
                    <p className="font-mono text-sm">{payment.payment_id}</p>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold text-lg mb-3">
                  {t("verifyPayment.contactDetails")}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600">
                      {t("verifyPayment.firstName")}
                    </p>
                    <p className="font-medium">
                      {formData.contact?.firstName || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">
                      {t("verifyPayment.lastName")}
                    </p>
                    <p className="font-medium">
                      {formData.contact?.lastName || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">{t("verifyPayment.email")}</p>
                    <p className="font-medium">
                      {formData.contact?.email || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">{t("verifyPayment.phone")}</p>
                    <p className="font-medium">
                      {formData.contact?.phone || "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Activity Details */}
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold text-lg mb-3">
                  {t("verifyPayment.activityDetails")}
                </h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600">
                      {t("verifyPayment.packageTour")}
                    </p>

                    <p className="font-medium">
                      {payment.bookable_name || "-"}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-600">
                        {t("verifyPayment.travelerFirstName")}
                      </p>{" "}
                      <p className="font-medium">
                        {formData.activity?.travelerFirst || "-"}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">
                        {t("verifyPayment.travelerLastName")}
                      </p>
                      <p className="font-medium">
                        {formData.activity?.travelerLast || "-"}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600">
                      {t("verifyPayment.meetingOption")}
                    </p>
                    <p className="font-medium">
                      {formData.activity?.meetingOption === "pickup"
                        ? t("verifyPayment.pickup")
                        : formData.activity?.meetingOption === "own"
                        ? t("verifyPayment.ownTransport")
                        : t("verifyPayment.decideLater")}
                    </p>
                    {formData.activity?.meetingOption === "pickup" && (
                      <div className="mt-2">
                        <p className="text-gray-600">
                          {t("verifyPayment.pickupLocation")}
                        </p>
                        <p className="font-medium">
                          {formData.activity?.pickupLocation || "-"}
                        </p>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-gray-600">
                      {t("verifyPayment.specialRequests")}
                    </p>
                    <p className="font-medium">
                      {formData.activity?.specialRequest ||
                        t("verifyPayment.none")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold text-lg mb-3">
                  {t("verifyPayment.paymentDetails")}
                </h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600">{t("verifyPayment.amount")}</p>
                    <p className="font-medium">
                      RM{" "}
                      {payment.amount
                        ? parseFloat(payment.amount).toFixed(2)
                        : "0.00"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">{t("verifyPayment.method")}</p>
                    <p className="font-medium">
                      {formData.paymentMethod === "bank"
                        ? t("verifyPayment.bankTransfer")
                        : t("verifyPayment.creditDebitCard")}
                    </p>
                  </div>

                  {formData.paymentMethod === "bank" ? (
                    <div className="bg-gray-50 p-4 rounded-md">
                      <div className="space-y-3">
                        <div>
                          <p className="text-gray-600 text-sm">
                            {t("verifyPayment.bankName")}
                          </p>
                          <p className="font-medium">
                            {formData.bankInfo?.bankName || "-"}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm">
                            {t("verifyPayment.accountNumber")}
                          </p>
                          <p className="font-medium">
                            {formData.bankInfo?.formattedAccountNumber || "-"}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm">
                            {t("verifyPayment.remarks")}
                          </p>
                          <p className="font-medium">
                            {formData.bankInfo?.remarks || "-"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-gray-50 p-4 rounded-md">
                      <div className="space-y-3">
                        <div>
                          <p className="text-gray-600 text-sm">
                            {t("verifyPayment.cardNumber")}
                          </p>
                          <p className="font-medium">
                            {formData.cardDetails?.formattedCardNumber
                              ? `•••• •••• •••• ${formData.cardDetails.formattedCardNumber.slice(
                                  -4
                                )}`
                              : "-"}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-gray-600 text-sm">
                              {t("verifyPayment.expiryDate")}
                            </p>
                            <p className="font-medium">
                              {formData.cardDetails?.expiryDate || "-"}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">
                              {t("verifyPayment.cardholder")}
                            </p>
                            <p className="font-medium">
                              {formData.cardDetails?.nameOnCard || "-"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
            >
              {t("verifyPayment.close")}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-100 text-gray-800 py-2 px-4 rounded-lg mb-4 transition-colors duration-200 cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        {t("verifyPayment.back")}
      </button>

      {/* Header and export buttons */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          💳 {t("verifyPayment.title")}
        </h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {[
            {
              label: exportLoading.excel
                ? t("verifyPayment.exporting")
                : t("verifyPayment.exportExcel"),
              onClick: exportToExcel,
              disabled: loading || payments.length === 0 || exportLoading.excel,
            },
            {
              label: exportLoading.pdf
                ? t("verifyPayment.exporting")
                : t("verifyPayment.exportPDF"),
              onClick: exportToPDF,
              disabled: loading || payments.length === 0 || exportLoading.pdf,
            },
            {
              label: exportLoading.print
                ? t("verifyPayment.preparing")
                : t("verifyPayment.print"),
              onClick: printTable,
              disabled: loading || payments.length === 0 || exportLoading.print,
            },
          ].map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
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
                pointerEvents: btn.disabled ? "none" : "auto",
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
                message.type === "success" ? "#d1e7dd" : "#f8d7da",
              color: message.type === "success" ? "#0f5132" : "#842029",
              border: `1px solid ${
                message.type === "success" ? "#badbcc" : "#f5c2c7"
              }`,
            }}
          >
            <svg width="20" height="20" role="img" aria-label="icon">
              <use
                xlinkHref={`#${
                  message.type === "success"
                    ? "check-circle-fill"
                    : "exclamation-triangle-fill"
                }`}
              />
            </svg>
            <span>{message.text}</span>
          </div>
        </div>
      )}

      {/* Payments Table */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : payments.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <p className="text-gray-600">{t("verifyPayment.noPaymentsFound")}</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-blue-700">
                <tr>
                  {[
                    "#",
                    t("verifyPayment.paymentId"),
                    t("verifyPayment.user"),
                    t("verifyPayment.bookingId"),
                    t("verifyPayment.resourceName"),
                    t("verifyPayment.type"),
                    t("verifyPayment.amount"),
                    t("verifyPayment.status"),
                    t("verifyPayment.transactionDate"),
                    t("verifyPayment.paymentProof"),
                    t("verifyPayment.managedBy"),
                    t("verifyPayment.actions"),
                  ].map((col) => (
                    <th
                      key={col}
                      className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {payments.map((p, index) => (
                  <tr
                    key={p.payment_id}
                    className="hover:bg-blue-50 transition"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {p.payment_id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {p.user_name || "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {p.booking_id || "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {p.bookable_name || "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {p.bookable_type === "tour"
                        ? t("verifyPayment.tour")
                        : t("verifyPayment.package")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">
                      RM {p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          p.status === "paid"
                            ? "bg-green-100 text-green-800"
                            : p.status === "failed"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {p.status === "paid"
                          ? t("verifyPayment.paid")
                          : p.status === "failed"
                          ? t("verifyPayment.failed")
                          : t("verifyPayment.pending")}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(p.transaction_date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {p.payment_proof ? (
                        <a
                          href={`http://localhost:5174/uploads/proof/${p.payment_proof}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          {t("verifyPayment.viewProof")}
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {p.admin_name || "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {/* Status Selector/Indicator - Fixed Width */}
                        <div className="w-28">
                          {p.status === "pending" ? (
                            <select
                              value={p.status}
                              onChange={(e) =>
                                updateStatus(p.payment_id, e.target.value)
                              }
                              className="w-full px-2 py-1.5 border border-gray-300 rounded-md font-medium bg-white cursor-pointer text-sm"
                            >
                              <option value="pending" disabled>
                                {t("verifyPayment.pending")}
                              </option>
                              <option value="paid">
                                {t("verifyPayment.paid")}
                              </option>
                              <option value="failed">
                                {t("verifyPayment.failed")}
                              </option>
                            </select>
                          ) : p.status === "paid" ? (
                            <div className="w-full text-center font-bold text-green-700 text-sm py-1.5">
                              {t("verifyPayment.successful")}
                            </div>
                          ) : (
                            <div className="w-full text-center font-bold text-red-700 text-sm py-1.5">
                              {t("verifyPayment.failed")}
                            </div>
                          )}
                        </div>

                        {/* Summary Button - Fixed Width */}
                        <button
                          onClick={() => handleShowSummary(p)}
                          className="w-20 px-2 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium text-sm text-center"
                        >
                          {t("verifyPayment.summary")}
                        </button>

                        {/* Delete Button - Fixed Width */}
                        <button
                          onClick={() => handleDelete(p.payment_id)}
                          className="w-20 px-2 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-md font-medium text-sm text-center"
                        >
                          {t("verifyPayment.delete")}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
        <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path
            d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
            0 0 0-1.08.022L7.477 9.417 5.384 
            7.323a.75.75 0 0 0-1.06 
            1.06L6.97 11.03a.75.75 0 0 0 
            1.079-.02l3.992-4.99a.75.75 0 0 
            0-.01-1.05z"
          />
        </symbol>
        <symbol
          id="exclamation-triangle-fill"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path
            d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
            0L.165 13.233c-.457.778.091 
            1.767.98 1.767h13.713c.889 0 
            1.438-.99.98-1.767L8.982 
            1.566zM8 5c.535 0 .954.462.9.995l-.35 
            3.507a.552.552 0 0 1-1.1 
            0L7.1 5.995A.905.905 0 0 1 8 
            5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
          />
        </symbol>
      </svg>

      {/* Summary Popup */}
      {showSummary && (
        <BookingSummaryPopup
          payment={selectedPayment}
          formData={formData}
          loading={summaryLoading}
          onClose={() => {
            setShowSummary(false);
            setFormData(null);
          }}
        />
      )}
    </div>
  );
};

export default VerifyPayment;