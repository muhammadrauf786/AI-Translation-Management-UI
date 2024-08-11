"use client";
import { useState } from 'react';
import FileUploader from '@/components/FileUploader';
import TranslationGrid from '@/components/TranslationGrid';
import ExportButton from '@/components/ExportButton';
import { Globe2, Loader2, Sparkles } from 'lucide-react';

export default function Home() {
    const [rowData, setRowData] = useState<any[]>([]);
    const [isTranslating, setIsTranslating] = useState(false);
    const [progress, setProgress] = useState(0); // For UI feedback during batch

    // Flatten nested JSON for the grid (simplified for demo)
    const flattenJSON = (obj: any, prefix = ''): { [key: string]: string } => {
        return Object.keys(obj).reduce((acc: any, k: string) => {
            const pre = prefix.length ? prefix + '.' : '';
            if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
                Object.assign(acc, flattenJSON(obj[k], pre + k));
            } else {
                acc[pre + k] = obj[k];
            }
            return acc;
        }, {});
    };

    const handleFileUpload = async (json: any) => {
        const flatEn = flattenJSON(json);
        
        // Convert to rowData array for AG Grid
        let initialRows = Object.keys(flatEn).map(key => ({
            key,
            en: flatEn[key],
            es: '', fr: '', de: '', ja: '', zh: ''
        }));
        
        setRowData(initialRows);
        await batchTranslate(flatEn, initialRows);
    };

    const batchTranslate = async (sourceData: any, rows: any[]) => {
        setIsTranslating(true);
        setProgress(0);
        
        const langs = ['ES', 'FR', 'DE', 'JA', 'ZH'];
        let updatedRows = [...rows];
        
        for (let i = 0; i < langs.length; i++) {
            const lang = langs[i];
            const lowerLang = lang.toLowerCase();
            
            try {
                const res = await fetch("/api/translate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sourceData, targetLanguage: lang }),
                });
                const data = await res.json();
                
                if (!data.error) {
                    // Update rows with new translations
                    updatedRows = updatedRows.map(row => ({
                        ...row,
                        [lowerLang]: data[row.key] || row[lowerLang]
                    }));
                    setRowData(updatedRows);
                }
            } catch (err) {
                console.error(\`Failed translating to \${lang}\`, err);
            }
            setProgress(Math.round(((i + 1) / langs.length) * 100));
        }
        
        setIsTranslating(false);
    };

    const handleCellValueChanged = (params: any) => {
        const updated = [...rowData];
        const index = updated.findIndex(r => r.key === params.data.key);
        if (index > -1) {
            updated[index] = params.data;
            setRowData(updated);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 flex flex-col font-sans overflow-hidden h-screen">
            <header className="h-20 border-b border-slate-200 bg-white px-8 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md">
                        <Globe2 className="w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 leading-none mb-1">Localizer<span className="text-indigo-500">.ai</span></h1>
                        <p className="text-xs text-slate-500 font-medium">Bulk i18n Translation Management</p>
                    </div>
                </div>
                
                {rowData.length > 0 && !isTranslating && (
                    <ExportButton rowData={rowData} />
                )}
            </header>

            <div className="flex-1 p-8 overflow-hidden flex flex-col relative">
                
                {rowData.length === 0 ? (
                    <div className="max-w-3xl mx-auto w-full h-full flex flex-col justify-center pb-20">
                        <FileUploader onFileUpload={handleFileUpload} />
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col h-full bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
                        
                        {/* Status Bar */}
                        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-xs font-bold text-slate-600">
                                    {rowData.length} Keys Found
                                </span>
                            </div>
                            
                            {isTranslating && (
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold">
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Translating... {progress}%
                                    </div>
                                    <div className="w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-indigo-600 transition-all duration-300" 
                                            style={{ width: \`\${progress}%\` }}
                                        />
                                    </div>
                                </div>
                            )}
                            
                            {!isTranslating && progress === 100 && (
                                <div className="flex items-center gap-2 text-emerald-600 text-sm font-bold">
                                    <Sparkles className="w-4 h-4" /> Translation Complete
                                </div>
                            )}
                        </div>

                        {/* Grid */}
                        <div className="flex-1 min-h-0">
                            <TranslationGrid 
                                rowData={rowData} 
                                onCellValueChanged={handleCellValueChanged} 
                            />
                        </div>
                        
                    </div>
                )}
                
            </div>
        </main>
    );
}
