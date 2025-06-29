// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ManagePackages = () => {
//   const [packages, setPackages] = useState([]);
//   const navigate = useNavigate();
//   const [message, setMessage] = useState({ text: '', type: '' });

//   useEffect(() => {
//     const fetchPackages = async () => {
//       try {
//         const response = await fetch('http://localhost:5174/packages_management');
//         const data = await response.json();
//         setPackages(data);
//       } catch (error) {
//         console.error('Error fetching packages:', error);
//         setMessage({ text: 'Error fetching packages.', type: 'error' });
//       }
//     };
//     fetchPackages();
//   }, []);

//   useEffect(() => {
//     if (message.text) {
//       const timer = setTimeout(() => {
//         setMessage({ text: '', type: '' });
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString(); 
//   };

//   const handleDelete = async (packageId) => {
//     if (window.confirm('Are you sure you want to delete this package?')) {
//       try {
//         const response = await fetch(`http://localhost:5174/delete_package?id=${packageId}`);
//         const result = await response.text();
//         if (response.ok) {
//           setPackages(packages.filter(p => p.package_id !== packageId));
//           setMessage({ text: 'Package deleted successfully.', type: 'success' });
//         } else {
//           setMessage({ text: result, type: 'error' });
//         }
//       } catch (error) {
//         console.error('Error deleting package:', error);
//         setMessage({ text: 'Error deleting package.', type: 'error' });
//       }
//     }
//   };

//   return (
//     <div style={{ padding: 30 }}>
//       <div style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: -10
//       }}>
//         <h2 style={{ fontSize: "24px", margin: 0, color: "#333" }}>
//           📦 Manage Packages
//         </h2>
//         <button
//           onClick={() => navigate('/add_packages')}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-base transition"
//         >
//           ➕ Add Package
//         </button>
//       </div>

//       {message.text && (
//         <div
//           style={{
//             position: 'fixed',
//             top: 20,
//             left: '50%',
//             transform: 'translateX(-50%)',
//             zIndex: 1050,
//             maxWidth: 600,
//             width: 'calc(100% - 40px)',
//             backgroundColor: message.type === 'success' ? '#d1f7ea' : '#fddede',
//             color: message.type === 'success' ? '#0f5132' : '#842029',
//             border: message.type === 'success'
//               ? '1px solid #badbcc'
//               : '1px solid #f5c2c7',
//             borderRadius: 4,
//             padding: '12px 16px',
//             fontSize: 16,
//             fontWeight: 500,
//             boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
//             display: 'flex',
//             alignItems: 'center',
//             gap: 10,
//           }}
//         >
//           <svg width="20" height="20" fill="currentColor" style={{ flexShrink: 0 }}>
//             <use xlinkHref={
//               message.type === 'success'
//                 ? '#check-circle-fill'
//                 : '#exclamation-triangle-fill'
//             } />
//           </svg>
//           <span>{message.text}</span>
//         </div>
//       )}

//       <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-5">
//         <table className="w-full text-sm text-left">
//           <thead className="bg-blue-800 text-white">
//             <tr>
//               <th className="px-4 py-3 font-medium">#</th>
//               <th className="px-4 py-3 font-medium">ID</th>
//               <th className="px-4 py-3 font-medium">Name</th>
//               <th className="px-4 py-3 font-medium">Price</th>
//               <th className="px-4 py-3 font-medium">Duration (days)</th>
//               <th className="px-4 py-3 font-medium">Created At</th>
//               <th className="px-4 py-3 font-medium">Edited By</th>
//               {/* <th className="px-4 py-3 font-medium">Image</th> */}
//               <th className="px-4 py-3 font-medium">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {packages.length > 0 ? (
//               packages.map((pkg, index) => (
//                 <tr key={pkg.package_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
//                   <td className="px-4 py-3">{index + 1}</td>
//                   <td className="px-4 py-3">{pkg.package_id}</td>
//                   <td className="px-4 py-3">{pkg.name}</td>
//                   <td className="px-4 py-3">${parseFloat(pkg.price).toFixed(2)}</td>
//                   <td className="px-4 py-3">{pkg.duration_days} days</td>
//                   <td className="px-4 py-3">{formatDate(pkg.created_at)}</td>
//                   <td className="px-4 py-3">{pkg.admin_name || '-'}</td>
//                   {/* <td className="px-4 py-3">
//                     {pkg.image_path ? (
//                       <img src={`http://localhost:5174/uploads/${pkg.image_path}`} alt="Package" style={{ height: 40, borderRadius: 4 }} />
//                     ) : '-'}
//                   </td> */}
//                   <td className="px-4 py-3">
//                     <div className="flex gap-3">
//                       <button
//                         onClick={() => {
//                           localStorage.setItem('edit_package_id', pkg.package_id);
//                           navigate('/edit_packages');
//                         }}
//                         className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(pkg.package_id)}
//                         className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md transition"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9" className="text-center px-4 py-5 text-gray-500">
//                   No packages available.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* SVG alert icons */}
//       <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
//         <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//             0 0 0-1.08.022L7.477 9.417 5.384 
//             7.323a.75.75 0 0 0-1.06 
//             1.06L6.97 11.03a.75.75 0 0 0 
//             1.079-.02l3.992-4.99a.75.75 0 0 
//             0-.01-1.05z"/>
//         </symbol>
//         <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//             0L.165 13.233c-.457.778.091 
//             1.767.98 1.767h13.713c.889 0 
//             1.438-.99.98-1.767L8.982 
//             1.566zM8 5c.535 0 .954.462.9.995l-.35 
//             3.507a.552.552 0 0 1-1.1 
//             0L7.1 5.995A.905.905 0 0 1 8 
//             5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
//         </symbol>
//       </svg>
//     </div>
//   );
// };

// export default ManagePackages;

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const ManagePackages = () => {
  const [packages, setPackages] = useState([]);
  const navigate = useNavigate();
  const [message, setMessage] = useState({ text: '', type: '' });
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false
  });
  const tableRef = useRef(null);

  // Helper function to load scripts dynamically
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
    const fetchPackages = async () => {
      try {
        const response = await fetch('http://localhost:5174/packages_management');
        const data = await response.json();
        setPackages(data);
      } catch (error) {
        console.error('Error fetching packages:', error);
        setMessage({ text: 'Error fetching packages.', type: 'error' });
      }
    };
    fetchPackages();
  }, []);

  // Export to Excel function
  const exportToExcel = async () => {
    if (!packages.length) {
      setMessage({ text: 'No data to export', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, excel: true }));

    try {
      // Load SheetJS from CDN
      await loadScript('https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js');
      
      const worksheet = window.XLSX.utils.json_to_sheet(
        packages.map((pkg, index) => ({
          '#': index + 1,
          'ID': pkg.package_id,
          'Name': pkg.name,
          'Price': `$${parseFloat(pkg.price).toFixed(2)}`,
          'Duration (days)': pkg.duration_days,
          'Created At': formatDate(pkg.created_at),
          'Edited By': pkg.admin_name || '-',
          // 'Image Path': pkg.image_path || '-'
        }))
      );
      
      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, "Packages");
      window.XLSX.writeFile(workbook, "Package_Records.xlsx", { compression: true });
    } catch (err) {
      console.error("Excel export error:", err);
      setMessage({ text: 'Failed to export to Excel', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, excel: false }));
    }
  };

  // Export to PDF function
  const exportToPDF = async () => {
    if (!packages.length) {
      setMessage({ text: 'No data to export', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, pdf: true }));

    try {
      // Load jsPDF and autotable from CDN
      await Promise.all([
        loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'),
        loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js')
      ]);

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const title = "Package Records";
      const headers = [
        '#',
        'ID',
        'Name',
        'Price',
        'Duration (days)',
        'Created At',
        'Edited By',
        // 'Image Path'
      ];
      
      const data = packages.map((pkg, index) => [
        index + 1,
        pkg.package_id,
        pkg.name,
        `$${parseFloat(pkg.price).toFixed(2)}`,
        pkg.duration_days,
        formatDate(pkg.created_at),
        pkg.admin_name || '-',
        // pkg.image_path || '-'
      ]);

      doc.text(title, 14, 15);
      doc.autoTable({
        head: [headers],
        body: data,
        startY: 20,
        theme: 'grid',
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold'
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        margin: { top: 20 },
        styles: {
          fontSize: 8,
          cellPadding: 2
        }
      });

      doc.save('Package_Records.pdf');
    } catch (err) {
      console.error("PDF export error:", err);
      setMessage({ text: 'Failed to export to PDF', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, pdf: false }));
    }
  };

  // Print function
  const printTable = () => {
    if (!packages.length) {
      setMessage({ text: 'No data to print', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, print: true }));

    try {
      const printWindow = window.open('', '_blank');
      const title = "Package Records";
      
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
                  <th>Price</th>
                  <th>Duration (days)</th>
                  <th>Created At</th>
                  <th>Edited By</th>
                </tr>
              </thead>
              <tbody>
                ${packages.map((pkg, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${pkg.package_id}</td>
                    <td>${pkg.name}</td>
                    <td>$${parseFloat(pkg.price).toFixed(2)}</td>
                    <td>${pkg.duration_days}</td>
                    <td>${formatDate(pkg.created_at)}</td>
                    <td>${pkg.admin_name || '-'}</td>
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
              // Auto-print when window loads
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

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(); 
  };

  const handleDelete = async (packageId) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      try {
        const response = await fetch(`http://localhost:5174/delete_package?id=${packageId}`);
        const result = await response.text();
        if (response.ok) {
          setPackages(packages.filter(p => p.package_id !== packageId));
          setMessage({ text: 'Package deleted successfully.', type: 'success' });
        } else {
          setMessage({ text: result, type: 'error' });
        }
      } catch (error) {
        console.error('Error deleting package:', error);
        setMessage({ text: 'Error deleting package.', type: 'error' });
      }
    }
  };
return (
    <div style={{ padding: 30 }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20
      }}>
        <h2 style={{ fontSize: "24px", margin: 0, color: "#333" }}>
          📦 Manage Packages
        </h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={exportToExcel} 
            style={{
              padding: '8px 16px',
              backgroundColor: '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              transition: 'background-color 0.2s',
              opacity: packages.length === 0 || exportLoading.excel ? 0.7 : 1,
              pointerEvents: packages.length === 0 || exportLoading.excel ? 'none' : 'auto'
            }}
          >
            {exportLoading.excel ? 'Exporting...' : 'Export to Excel'}
          </button>
          <button 
            onClick={exportToPDF} 
            style={{
              padding: '8px 16px',
              backgroundColor: '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              transition: 'background-color 0.2s',
              opacity: packages.length === 0 || exportLoading.pdf ? 0.7 : 1,
              pointerEvents: packages.length === 0 || exportLoading.pdf ? 'none' : 'auto'
            }}
          >
            {exportLoading.pdf ? 'Exporting...' : 'Export to PDF'}
          </button>
          <button 
            onClick={printTable} 
            style={{
              padding: '8px 16px',
              backgroundColor: '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              transition: 'background-color 0.2s',
              opacity: packages.length === 0 || exportLoading.print ? 0.7 : 1,
              pointerEvents: packages.length === 0 || exportLoading.print ? 'none' : 'auto'
            }}
          >
            {exportLoading.print ? 'Preparing...' : 'Print'}
          </button>
          <button
            onClick={() => navigate('/add_packages')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-base transition"
          >
            ➕ Add Package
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
          <svg width="20" height="20" fill="currentColor" style={{ flexShrink: 0 }}>
            <use xlinkHref={
              message.type === 'success'
                ? '#check-circle-fill'
                : '#exclamation-triangle-fill'
            } />
          </svg>
          <span>{message.text}</span>
        </div>
      )}

      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-5">
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="px-4 py-3 font-medium">#</th>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Duration (days)</th>
              <th className="px-4 py-3 font-medium">Created At</th>
              <th className="px-4 py-3 font-medium">Edited By</th>
              {/* <th className="px-4 py-3 font-medium">Image</th> */}
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {packages.length > 0 ? (
              packages.map((pkg, index) => (
                <tr key={pkg.package_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{pkg.package_id}</td>
                  <td className="px-4 py-3">{pkg.name}</td>
                  <td className="px-4 py-3">${parseFloat(pkg.price).toFixed(2)}</td>
                  <td className="px-4 py-3">{pkg.duration_days} days</td>
                  <td className="px-4 py-3">{formatDate(pkg.created_at)}</td>
                  <td className="px-4 py-3">{pkg.admin_name || '-'}</td>
                  {/* <td className="px-4 py-3">
                    {pkg.image_path ? (
                      <img src={`http://localhost:5174/uploads/${pkg.image_path}`} alt="Package" style={{ height: 40, borderRadius: 4 }} />
                    ) : '-'}
                  </td> */}
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          localStorage.setItem('edit_package_id', pkg.package_id);
                          navigate('/edit_packages');
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(pkg.package_id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center px-4 py-5 text-gray-500">
                  No packages available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* SVG alert icons */}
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

export default ManagePackages;