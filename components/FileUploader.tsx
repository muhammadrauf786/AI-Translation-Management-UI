"use client";
import React, { useCallback } from 'react';
import { UploadCloud } from 'lucide-react';

interface FileUploaderProps {
    onFileUpload: (data: any) => void;
}

export default function FileUploader({ onFileUpload }: FileUploaderProps) {
    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        processFile(file);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processFile(file);
    };

    const processFile = (file: File) => {
        if (file.type !== "application/json" && !file.name.endsWith(".json")) {
            alert("Please upload a valid JSON file.");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const json = JSON.parse(e.target?.result as string);
                onFileUpload(json);
            } catch (err) {
                alert("Invalid JSON format.");
            }
        };
        reader.readAsText(file);
    };

    return (
        <div 
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="w-full h-full min-h-[300px] border-2 border-dashed border-indigo-200 bg-indigo-50/30 rounded-3xl flex flex-col items-center justify-center p-8 text-center transition-colors hover:bg-indigo-50/80 group"
        >
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-8 h-8 text-indigo-500" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Upload en.json</h2>
            <p className="text-slate-500 text-sm mb-8 max-w-sm">Drag and drop your base english translation file here to begin the batch localization process.</p>
            
            <label className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl cursor-pointer hover:bg-indigo-700 transition-colors shadow-lg">
                Browse Files
                <input 
                    type="file" 
                    accept=".json" 
                    className="hidden" 
                    onChange={handleChange}
                />
            </label>
        </div>
    );
}
