// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiMoreVertical } from 'react-icons/fi';

// const ManageTours = () => {
//   const [tours, setTours] = useState([]);
//   const navigate = useNavigate();
//   const [message, setMessage] = useState({ text: '', type: '' });

//   useEffect(() => {
//     const fetchTours = async () => {
//       try {
//         const response = await fetch('http://localhost:5174/manage_tour');
//         const data = await response.json();
//         setTours(data);
//       } catch (error) {
//         console.error('Error fetching tours:', error);
//         setMessage({ text: 'Error fetching tours.', type: 'error' });
//       }
//     };
//     fetchTours();
//   }, []);

//   useEffect(() => {
//     if (message.text) {
//       const timer = setTimeout(() => {
//         setMessage({ text: '', type: '' });
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);

//   const handleDelete = async (tourId) => {
//     if (window.confirm('Are you sure you want to delete this tour?')) {
//       try {
//         const response = await fetch(`http://localhost:5174/delete_tour?id=${tourId}`);
//         const result = await response.text();
//         if (response.ok) {
//           setTours(tours.filter(tour => tour.tour_id !== tourId));
//           setMessage({ text: 'Tour deleted successfully.', type: 'success' });
//         } else {
//           setMessage({ text: result, type: 'error' });
//         }
//       } catch (error) {
//         console.error('Error deleting tour:', error);
//         setMessage({ text: 'Error deleting tour.', type: 'error' });
//       }
//     }
//   };
//   return (
//     <div style={{ padding: 30 }}>
//     <div style={{
//       display: "flex",
//       justifyContent: "space-between",
//       alignItems: "center",
//       marginBottom: -10
//     }}>
//       <h2 style={{ fontSize: "24px", margin: 0, color: "#333" }}>
//         📍 Manage Tours
//       </h2>
//       <button
//         onClick={() => navigate('/add_tour')}
//         className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-base transition"
//       >
//         ➕ Add Tour
//       </button>
//     </div>

//   {message.text && (
//     <div
//       style={{
//         position: 'fixed',
//         top: 20,
//         left: '50%',
//         transform: 'translateX(-50%)',
//         zIndex: 1050,
//         maxWidth: 600,
//         width: 'calc(100% - 40px)',
//         backgroundColor: message.type === 'success' ? '#d1f7ea' : '#fddede',
//         color: message.type === 'success' ? '#0f5132' : '#842029',
//         border: message.type === 'success'
//           ? '1px solid #badbcc'
//           : '1px solid #f5c2c7',
//         borderRadius: 4,
//         padding: '12px 16px',
//         fontSize: 16,
//         fontWeight: 500,
//         boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
//         display: 'flex',
//         alignItems: 'center',
//         gap: 10,
//       }}
//     >
//       <svg 
//         width="20" 
//         height="20" 
//         fill="currentColor" 
//         style={{ flexShrink: 0 }}
//       >
//         <use xlinkHref={
//           message.type === 'success' 
//             ? '#check-circle-fill' 
//             : '#exclamation-triangle-fill'
//         } />
//       </svg>
//       <span>{message.text}</span>
//     </div>
//   )}
//   <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-5">
//     <table className="w-full text-sm text-left">
//       <thead className="bg-blue-800 text-white">
//         <tr>
//           <th className="px-4 py-3 font-medium">#</th>
//           <th className="px-4 py-3 font-medium">ID</th>
//           <th className="px-4 py-3 font-medium">Name</th>
//           <th className="px-4 py-3 font-medium">Description</th>
//           <th className="px-4 py-3 font-medium">Price</th>
//           <th className="px-4 py-3 font-medium">Edited By</th>
//           <th className="px-4 py-3 font-medium">Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {tours.length > 0 ? (
//           tours.map((tour, index) => (
//             <tr
//               key={tour.tour_id}
//               className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition"
//             >
//               <td className="px-4 py-3">{index + 1}</td>
//               <td className="px-4 py-3">{tour.tour_id}</td>
//               <td className="px-4 py-3">{tour.name}</td>
//               <td className="px-4 py-3">{tour.description}</td>
//               <td className="px-4 py-3">${tour.price}</td>
//               <td className="px-4 py-3">{tour.admin_name || '-'}</td>
//               <td className="px-4 py-3">
//                 <div className="flex gap-3">
//                   <button
//                     onClick={() => {
//                       localStorage.setItem('edit_tour_id', tour.tour_id);
//                       navigate('/edit_tour');
//                     }}
//                     className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(tour.tour_id)}
//                     className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md transition"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           ))
//         ) : (
//           <tr>
//             <td
//               colSpan="6"
//               className="text-center px-4 py-5 text-gray-500"
//             >
//               No tours available.
//             </td>
//           </tr>
//         )}
//       </tbody>
//     </table>
//   </div>

//         {/* SVG alert icons (hidden) */}
//   <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
//     <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//       <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//         0 0 0-1.08.022L7.477 9.417 5.384 
//         7.323a.75.75 0 0 0-1.06 
//         1.06L6.97 11.03a.75.75 0 0 0 
//         1.079-.02l3.992-4.99a.75.75 0 0 
//         0-.01-1.05z"/>
//     </symbol>
//     <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//       <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//         0L.165 13.233c-.457.778.091 
//         1.767.98 1.767h13.713c.889 0 
//         1.438-.99.98-1.767L8.982 
//         1.566zM8 5c.535 0 .954.462.9.995l-.35 
//         3.507a.552.552 0 0 1-1.1 
//         0L7.1 5.995A.905.905 0 0 1 8 
//         5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
//     </symbol>
//   </svg>

//       </div>
//     );
//   };

// // Styles
// const thStyle = {
//   padding: 10,
//   textAlign: 'left',
//   fontWeight: '600',
//   minWidth: 100,
// };

// const tdStyle = {
//   padding: 10,
//   borderBottom: '1px solid #ddd',
//   verticalAlign: 'middle',
// };

// const editBtnStyle = {
//   backgroundColor: '#1E90FF',
//   color: '#000',
//   padding: '6px 12px',
//   border: 'none',
//   borderRadius: 4,
//   cursor: 'pointer',
//   fontWeight: 500,
// };

// const deleteBtnStyle = {
//   backgroundColor: '#dc3545',
//   color: '#fff',
//   padding: '6px 12px',
//   border: 'none',
//   borderRadius: 4,
//   cursor: 'pointer',
//   fontWeight: 500,
// };

// export default ManageTours;

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const ManageTours = () => {
  const [tours, setTours] = useState([]);
  const navigate = useNavigate();
  const [message, setMessage] = useState({ text: '', type: '' });
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false
  });
  const tableRef = useRef(null);

  const loadScript = (src) => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  };

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await fetch('http://localhost:5174/manage_tour');
        const data = await response.json();
        setTours(data);
      } catch (error) {
        console.error('Error fetching tours:', error);
        setMessage({ text: 'Error fetching tours.', type: 'error' });
      }
    };
    fetchTours();
  }, []);

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const exportToExcel = async () => {
    if (!tours.length) {
      setMessage({ text: 'No data to export', type: 'error' });
      return;
    }
    setExportLoading(prev => ({ ...prev, excel: true }));

    try {
      await loadScript('https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js');
      
      const worksheet = window.XLSX.utils.json_to_sheet(
        tours.map((tour, index) => ({
          '#': index + 1,
          'ID': tour.tour_id,
          'Name': tour.name,
          'Description': tour.description,
          'Price': `$${tour.price}`,
          'Edited By': tour.admin_name || '-'
        }))
      );
      
      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, "Tours");
      window.XLSX.writeFile(workbook, "Tour_Records.xlsx", { compression: true });
    } catch (err) {
      console.error("Excel export error:", err);
      setMessage({ text: 'Failed to export to Excel', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, excel: false }));
    }
  };

  const exportToPDF = async () => {
    if (!tours?.length) {
      setMessage({ text: 'No tour data to export', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, pdf: true }));

    try {
      // 1. Enhanced script loading with retry and timeout
      const loadWithRetry = async (url, retries = 3) => {
        for (let i = 0; i < retries; i++) {
          try {
            await loadScript(url);
            return;
          } catch (err) {
            if (i === retries - 1) throw err;
            await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }
      };

      await Promise.race([
        Promise.all([
          loadWithRetry('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'),
          loadWithRetry('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js')
        ]),
        new Promise((_, reject) => setTimeout(() => reject(new Error('PDF export timed out')), 15000))
      ]);

      if (!window.jspdf?.jsPDF) {
        throw new Error('PDF library not loaded properly');
      }

      const { jsPDF } = window.jspdf;
      
      // 2. Create PDF with metadata and landscape orientation
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        compress: true
      });

      doc.setProperties({
        title: 'Tour Records',
        subject: 'Tour management records',
        author: 'Your Application',
        keywords: 'tours, export, records'
      });

      const title = "Tour Records";
      const headers = ['#', 'ID', 'Name', 'Description', 'Price', 'Edited By'];
      
      // 3. Safe data preparation with error handling
      const data = tours.map((tour, index) => {
        try {
          return [
            index + 1,
            tour.tour_id || '-',
            tour.name || '-',
            tour.description || '-',
            `$${tour.price ? parseFloat(tour.price).toFixed(2) : "0.00"}`,
            tour.admin_name || '-'
          ];
        } catch (err) {
          console.error('Error processing tour:', tour, err);
          return Array(headers.length).fill('ERROR');
        }
      }).filter(row => !row.includes('ERROR'));

      // 4. Add title and page info
      doc.setFontSize(16);
      doc.text(title, 14, 15);
      doc.setFontSize(10);
      doc.text(`Page 1`, doc.internal.pageSize.width - 20, 15);

      // 5. Configure table with proper column widths
      const tableConfig = {
        head: [headers],
        startY: 20,
        theme: 'grid',
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold',
          fontSize: 9
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        margin: { top: 20 },
        styles: {
          fontSize: 8,
          cellPadding: 2,
          overflow: 'linebreak',
          minCellHeight: 8
        },
        columnStyles: {
          0: { cellWidth: 8 },   // #
          1: { cellWidth: 15 },  // ID
          2: { cellWidth: 25 },  // Name
          3: { cellWidth: 60 },  // Description (wider for text)
          4: { cellWidth: 15 },  // Price
          5: { cellWidth: 20 }   // Edited By
        },
        didDrawPage: (data) => {
          // Footer with page number
          doc.setFontSize(8);
          doc.text(
            `Page ${data.pageNumber} of ${data.pageCount}`,
            data.settings.margin.left,
            doc.internal.pageSize.height - 10
          );
        }
      };

      // 6. Process data in chunks if needed
      const itemsPerPage = 40;
      if (data.length > itemsPerPage) {
        let pageNumber = 1;
        
        for (let i = 0; i < data.length; i += itemsPerPage) {
          if (i > 0) {
            doc.addPage();
            pageNumber++;
            doc.text(`Page ${pageNumber}`, doc.internal.pageSize.width - 20, 15);
          }
          
          const pageData = data.slice(i, i + itemsPerPage);
          doc.autoTable({
            ...tableConfig,
            body: pageData,
            pageNumber: pageNumber
          });

          // Small delay to prevent UI freezing
          await new Promise(resolve => setTimeout(resolve, 50));
        }
      } else {
        doc.autoTable({
          ...tableConfig,
          body: data,
          pageNumber: 1,
          pageCount: 1
        });
      }

      // 7. Save with timestamp in filename
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      doc.save(`Tour_Records_${timestamp}.pdf`);
      
      setMessage({ 
        type: 'success' 
      });

    } catch (err) {
      console.error("PDF export error:", {
        error: err,
        toursCount: tours.length,
        timestamp: new Date().toISOString()
      });
      
      setMessage({ 
        text: `PDF export failed: ${err.message}`,
        type: 'error' 
      });
    } finally {
      setExportLoading(prev => ({ ...prev, pdf: false }));
    }
  };

  const printTable = () => {
    if (!tours.length) {
      setMessage({ text: 'No data to print', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, print: true }));

    try {
      const printWindow = window.open('', '_blank');
      const title = "Tour Records";
      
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
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Edited By</th>
                </tr>
              </thead>
              <tbody>
                ${tours.map((tour, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${tour.tour_id}</td>
                    <td>${tour.name}</td>
                    <td>${tour.description}</td>
                    <td>$${tour.price}</td>
                    <td>${tour.admin_name || '-'}</td>
                  </tr>
                `).join('')}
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
                Print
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
                Close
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
      setMessage({ text: 'Failed to open print window', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, print: false }));
    }
  };

  const handleDelete = async (tourId) => {
    if (window.confirm('Are you sure you want to delete this tour?')) {
      try {
        const response = await fetch(`http://localhost:5174/delete_tour?id=${tourId}`);
        const result = await response.text();
        if (response.ok) {
          setTours(tours.filter(tour => tour.tour_id !== tourId));
          setMessage({ text: 'Tour deleted successfully.', type: 'success' });
        } else {
          setMessage({ text: result, type: 'error' });
        }
      } catch (error) {
        console.error('Error deleting tour:', error);
        setMessage({ text: 'Error deleting tour.', type: 'error' });
      }
    }
  };

  return (
  <div style={{ padding: 30 }}>
    <div style={{ display: "flex", flexDirection: "column", marginBottom: 20 }}>
      <h2 style={{ fontSize: "24px", margin: 0, color: "#333", marginBottom: '10px' }}>
        📍 Manage Tours
      </h2>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
      <div style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
          {[
            {
              label: exportLoading.excel ? 'Exporting...' : 'Export to Excel',
              onClick: exportToExcel,
              disabled: tours.length === 0 || exportLoading.excel
            },
            {
              label: exportLoading.pdf ? 'Exporting...' : 'Export to PDF',
              onClick: exportToPDF,
              disabled: tours.length === 0 || exportLoading.pdf
            },
            {
              label: exportLoading.print ? 'Preparing...' : 'Print',
              onClick: printTable,
              disabled: tours.length === 0 || exportLoading.print
            }
          ].map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
              style={{
                padding: '8px 16px',
                backgroundColor: '#2c3e50',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: btn.disabled ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                transition: 'background-color 0.2s',
                opacity: btn.disabled ? 0.7 : 1,
                pointerEvents: btn.disabled ? 'none' : 'auto'
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Right: Add Tour button */}
        <button
          onClick={() => navigate('/add_tour')}
          style={{
            padding: '8px 16px',
            backgroundColor: '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            transition: 'background-color 0.2s',
            whiteSpace: 'nowrap'
          }}
        >
          ➕ Add Tour
        </button>
      </div>
    </div>

      {message.text && (
        <div
          style={{
            position: 'fixed',
            top: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1050,
            maxWidth: 600,
            width: 'calc(100% - 40px)',
            backgroundColor: message.type === 'success' ? '#d1f7ea' : '#fddede',
            color: message.type === 'success' ? '#0f5132' : '#842029',
            border: message.type === 'success'
              ? '1px solid #badbcc'
              : '1px solid #f5c2c7',
            borderRadius: 4,
            padding: '12px 16px',
            fontSize: 16,
            fontWeight: 500,
            boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <svg 
            width="20" 
            height="20" 
            fill="currentColor" 
            style={{ flexShrink: 0 }}
          >
            <use xlinkHref={
              message.type === 'success' 
                ? '#check-circle-fill' 
                : '#exclamation-triangle-fill'
            } />
          </svg>
          <span>{message.text}</span>
        </div>
      )}

      <div style={{ overflowX: 'auto', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderRadius: '8px', backgroundColor: 'white', marginTop: '20px' }}>
        <table style={{ width: '100%', fontSize: '14px', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#1e40af', color: 'white' }}>
            <tr>
              <th style={{ padding: '12px 16px', fontWeight: '600' }}>#</th>
              <th style={{ padding: '12px 16px', fontWeight: '600' }}>ID</th>
              <th style={{ padding: '12px 16px', fontWeight: '600' }}>Name</th>
              <th style={{ padding: '12px 16px', fontWeight: '600' }}>Description</th>
              <th style={{ padding: '12px 16px', fontWeight: '600' }}>Price</th>
              <th style={{ padding: '12px 16px', fontWeight: '600' }}>Edited By</th>
              <th style={{ padding: '12px 16px', fontWeight: '600' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tours.length > 0 ? (
              tours.map((tour, index) => (
                <tr
                  key={tour.tour_id}
                  style={{
                    backgroundColor: index % 2 === 0 ? 'white' : '#f0f9ff',
                    transition: 'background-color 0.2s',
                    ':hover': { backgroundColor: '#e0f2fe' }
                  }}
                >
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>{index + 1}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>{tour.tour_id}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>{tour.name}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>{tour.description}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>${tour.price}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>{tour.admin_name || '-'}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        onClick={() => {
                          localStorage.setItem('edit_tour_id', tour.tour_id);
                          navigate('/edit_tour');
                        }}
                        style={{
                          backgroundColor: '#2563eb',
                          color: 'white',
                          padding: '6px 12px',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontWeight: '500',
                          transition: 'background-color 0.2s',
                          ':hover': { backgroundColor: '#1d4ed8' }
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(tour.tour_id)}
                        style={{
                          backgroundColor: '#dc3545',
                          color: 'white',
                          padding: '6px 12px',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontWeight: '500',
                          transition: 'background-color 0.2s',
                          ':hover': { backgroundColor: '#bb2d3b' }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  style={{ padding: '16px', textAlign: 'center', color: '#6b7280' }}
                >
                  No tours available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
        <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
            0 0 0-1.08.022L7.477 9.417 5.384 
            7.323a.75.75 0 0 0-1.06 
            1.06L6.97 11.03a.75.75 0 0 0 
            1.079-.02l3.992-4.99a.75.75 0 0 
            0-.01-1.05z"/>
        </symbol>
        <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
            0L.165 13.233c-.457.778.091 
            1.767.98 1.767h13.713c.889 0 
            1.438-.99.98-1.767L8.982 
            1.566zM8 5c.535 0 .954.462.9.995l-.35 
            3.507a.552.552 0 0 1-1.1 
            0L7.1 5.995A.905.905 0 0 1 8 
            5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
        </symbol>
      </svg>
    </div>
  );
};

export default ManageTours;