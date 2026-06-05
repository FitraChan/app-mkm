import React from "react";
import {Lucide} from "@/base-components";

export default function ButtonExportDaftarMahasiswa({ onHandlePdf, onHandleExcel  }) {
    return (
        <div className="flex mt-5 sm:mt-0">
            <button
                id="tabulator-print"
                className="btn btn-outline-secondary w-1/2 sm:w-auto mr-2"
                onClick={onHandlePdf}
            >
                <Lucide icon="Printer" className="w-4 h-4 mr-2" /> Print
            </button>
            <button className="btn btn-outline-secondary w-1/2 sm:w-auto mr-2"
                    onClick={onHandleExcel}
            >
                <Lucide icon="FileText" className="w-4 h-4 mr-2" /> Export
            </button>
        </div>
    )
}