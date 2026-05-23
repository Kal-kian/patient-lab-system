'use client';

import { Download } from 'lucide-react';

interface PDFExportProps {
  elementId: string;
  fileName?: string;
  buttonText?: string;
}

export default function PDFExport({ 
  elementId, 
  fileName = 'lab-results.pdf', 
  buttonText = 'Download PDF' 
}: PDFExportProps) {
  
  const exportToPDF = () => {
    // Get the element to print
    const element = document.getElementById(elementId);
    if (!element) {
      console.error('Element not found:', elementId);
      return;
    }

    // Save original title
    const originalTitle = document.title;
    document.title = fileName.replace('.pdf', '');
    
    // Clone the element to avoid affecting the page
    const clone = element.cloneNode(true) as HTMLElement;
    clone.style.margin = '0';
    clone.style.padding = '20px';
    clone.style.backgroundColor = 'white';
    clone.style.color = 'black';
    
    // Create a print-friendly container
    const printContainer = document.createElement('div');
    printContainer.appendChild(clone);
    
    // Add hospital logo and styling
    const style = document.createElement('style');
    style.textContent = `
      @media print {
        body * {
          visibility: hidden;
        }
        #print-area, #print-area * {
          visibility: visible;
        }
        #print-area {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          padding: 20px;
        }
        .no-print {
          display: none !important;
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        th, td {
          border: 1px solid #ddd;
          padding: 8px;
          text-align: left;
        }
        th {
          background-color: #f2f2f2;
        }
      }
    `;
    
    printContainer.id = 'print-area';
    printContainer.appendChild(style);
    document.body.appendChild(printContainer);
    
    // Print
    window.print();
    
    // Clean up
    document.body.removeChild(printContainer);
    document.title = originalTitle;
  };

  return (
    <button
      onClick={exportToPDF}
      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      <Download className="w-4 h-4" />
      {buttonText}
    </button>
  );
}