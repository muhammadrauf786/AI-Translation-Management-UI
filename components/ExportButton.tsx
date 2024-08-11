"use client";
import React from 'react';
import { Download } from 'lucide-react';

interface ExportButtonProps {
    rowData: any[];
}

export default function ExportButton({ rowData }: ExportButtonProps) {
    
    const handleExport = () => {
        // Prepare individual JSON files from grid data
        const langs = ['es', 'fr', 'de', 'ja', 'zh'];
        
        langs.forEach(lang => {
            const outJson: any = {};
            rowData.forEach(row => {
                // If a translation exists use it, fallback to English if empty
                outJson[row.key] = row[lang] || row.en;
            });
            
            const blob = new Blob([JSON.stringify(outJson, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = \`\${lang}.json\`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    };

    return (
        <button 
            onClick={handleExport}
            className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-lg"
        >
            <Download className="w-4 h-4" /> Export JSON Files
        </button>
    );
}
