"use client";
import React, { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

interface TranslationGridProps {
    rowData: any[];
    onCellValueChanged: (params: any) => void;
}

export default function TranslationGrid({ rowData, onCellValueChanged }: TranslationGridProps) {
    const columnDefs = useMemo(() => [
        { 
            field: 'key', 
            headerName: 'JSON Key',
            pinned: 'left',
            lockPinned: true,
            cellClass: 'font-mono text-xs text-slate-500 bg-slate-50',
            editable: false,
            width: 250
        },
        { 
            field: 'en', 
            headerName: 'English (Source)',
            width: 300,
            editable: false,
            cellClass: 'bg-slate-50'
        },
        { field: 'es', headerName: 'Spanish (ES)', editable: true, width: 250 },
        { field: 'fr', headerName: 'French (FR)', editable: true, width: 250 },
        { field: 'de', headerName: 'German (DE)', editable: true, width: 250 },
        { field: 'ja', headerName: 'Japanese (JA)', editable: true, width: 250 },
        { field: 'zh', headerName: 'Chinese (ZH)', editable: true, width: 250 }
    ], []);

    const defaultColDef = useMemo(() => ({
        resizable: true,
        sortable: true,
        filter: true,
        cellStyle: { display: 'flex', alignItems: 'center' }
    }), []);

    return (
        <div className="ag-theme-alpine w-full h-full rounded-2xl overflow-hidden shadow-sm border border-slate-200">
            <AgGridReact
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                onCellValueChanged={onCellValueChanged}
                rowHeight={48}
                headerHeight={48}
                animateRows={true}
            />
        </div>
    );
}
