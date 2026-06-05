import React, {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {getDaftarUlang} from "@/utils/api";
import jsPDF from "jspdf";
import XLSX from "xlsx";
import 'jspdf-autotable';
import SearchDaftarUlang from "@/views/DaftarUlang/partials/SearchDaftarUlang";
import LimitDaftarUlang from "@/views/DaftarUlang/partials/LimitDaftarUlang";
import ButtonExportDaftarUlang from "@/views/DaftarUlang/partials/ButtonExportDaftarUlang";
import DaftarUlangList from "@/views/DaftarUlang/partials/DaftarUlangList";

export default function DaftarUlang({ setTitle }) {
    const [idLimit, setIdLimits] = useState(10);
    const [searchParams, setSearchParams] = useSearchParams();
    const [daftarUlang, setDaftarUlang] = useState([]);
    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    });

    setTitle('Daftar Ulang');

    useEffect(() => {
        getDaftarUlang(idLimit).then(({ data }) => {
            setDaftarUlang(data);
        });
    }, [idLimit]);

    async function onAfterUpdateDelete(data) {
        setDaftarUlang(data);
    }

    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

    const filteredDaftarUlang = daftarUlang.filter((daftarUlangs) => {
        return daftarUlangs.namaLengkap.toLowerCase().includes(
            keyword.toLowerCase()
        );
    });

    const handleExcelDaftarUlangDownload = () => {
        const ws = XLSX.utils.json_to_sheet(daftarUlang);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
        XLSX.writeFile(wb, 'daftarUlang.xlsx');
    }

    const handlePdfDaftarUlangDownload = () => {
        const pdf = new jsPDF();
        pdf.autoTable({
            head: [['Nomer', 'No Daftar', 'Nama Siswa', 'Jurusan', 'Gelombang', 'Status']],
            body: daftarUlang.map((item, index) => [index + 1, item.noDaftar,
                item.namaLengkap, item.idJurusan, item.idGelombang, item.status
            ])
        });

        pdf.save('daftarUlang.pdf');
    }

    function onHandleLimit(event) {
        setIdLimits(event.target.value);
    }

    return (
        <>
            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Daftar Ulang</h2>
                <div className="w-full sm:w-auto flex mt-4 sm:mt-0">
                </div>

            </div>
            <div className="intro-y box p-5 mt-5">
                <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
                    <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                        <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">
                            <SearchDaftarUlang keyword={keyword} keywordChange={onKeywordChangeHandler} />
                            <LimitDaftarUlang limits={idLimit} handleLimit={onHandleLimit} />
                        </div>
                    </div>
                    <ButtonExportDaftarUlang onHandlePdf={handlePdfDaftarUlangDownload} onHandleExcel={handleExcelDaftarUlangDownload}/>
                </div>
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarUlangList daftarUlang={filteredDaftarUlang} onAfterAddUpdateDelete={onAfterUpdateDelete} />
                </div>
            </div>
        </>
    )
}