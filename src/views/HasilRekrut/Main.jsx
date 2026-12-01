import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getHasilRekrut } from "@/utils/api";
import 'jspdf-autotable';
import SearchDaftarMember from "@/views/HasilRekrut/partials/SearchDaftarMember";
import PaginationDaftarMember from "@/views/HasilRekrut/partials/PaginationDaftarMember";
import DaftarMemberList from "@/views/HasilRekrut/partials/DaftarMemberList";
import { Alert, Lucide } from "@/base-components";
import * as XLSX from 'xlsx';
import TahunAjaranDaftarMahasiswa from "@/views/DaftarMahasiswa/partials/TahunAjaranDaftarMahasiswa";





export default function DaftarMember({ setTitle }) {

    const [idTahunAjaran, setIdTahunAjaran] = useState(0);

    const [alert, setAlert] = useState(false);
    const [status, setStatus] = useState('');
    const [message, setMessage] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const [daftarMbm, setDaftarMbm] = useState([]);
    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [limit, setLimit] = useState(8);

    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const [program, setProgram] = useState(0);




    setTitle('Hasil Rekrut');

    function handleProgram(event) {
        setProgram(event.target.value);
    }

    function handlePageChange(page) {
        setCurrentPage(page);
    }
    function handleIdTahunAjaran(event) {


        setIdTahunAjaran(event.target.value);
    }


    useEffect(() => {
        getHasilRekrut(program,idTahunAjaran).then(({ data }) => {

            setDaftarMbm(data.data);
            setTotalItems(data.data.length);
        });
    }, [program,idTahunAjaran]);



    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }



    const filteredDaftarMbm = daftarMbm.filter((daftarMember) => {
        return daftarMember.name.toLowerCase().includes(
            keyword.toLowerCase()
        );
    });

    const currentItems = keyword ? filteredDaftarMbm.slice(0, endIndex) : filteredDaftarMbm.slice(startIndex, endIndex);





    function onAfterUpdateAdmin(data) {
        setDaftarMbm(data);
    }

    function dismiss() {
        setAlert(false);
    }

    const halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;

    const exportToExcel = () => {
        // Pastikan ada data sebelum mengekspor
        if (daftarMbm.length === 0) {
            alert("No data available to export");
            return;
        }

        // Membuat worksheet dari data JSON
        //  const ws = XLSX.utils.json_to_sheet(daftarMbm);

        const header = [["No", "Nama", "Pencari Info", "Cama", "Mahasiswa"]];
        const rows = daftarMbm.map((data, index) => [index + 1, data.name, data.jumlah_aplikan, data.jumlah_cama, data.jml_mahasiswa]);



        const ws = XLSX.utils.aoa_to_sheet([...header, ...rows], { origin: "A2" });
        XLSX.utils.sheet_add_aoa(ws, [["LAPORAN DATA REKRUT MEMBER"]], { origin: "A1" });

        // Membuat workbook dari worksheet
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

        // Menyimpan dan mengunduh file Excel
        XLSX.writeFile(wb, "data_rekrut_member.xlsx");
    };

    return (
        <>

            <div className="intro-y flex flex-col sm:flex-row sm:items-end mt-8 gap-3">
                <h2 className="text-lg font-medium mr-auto">
                    Hasil Rekrut
                </h2>

                {/* Filter Program Pendidikan */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">

                    {/* FILTER PROGRAM */}
                    <div>
                        <label
                            htmlFor="filter-program"
                            className="form-label text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                        >
                            Program Pendidikan
                        </label>

                        <select
                            id="filter-program"
                            className="form-select w-full"
                            value={program}
                            onChange={handleProgram}
                        >
                            <option value="0">Semua Program (S1 / S2)</option>
                            <option value="1">Program S1</option>
                            <option value="2">Program S2</option>
                        </select>
                    </div>

                    {/* FILTER TAHUN AJARAN */}
                    <div>
                        <label
                            className="form-label text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                        >
                            Tahun Ajaran
                        </label>

                        <TahunAjaranDaftarMahasiswa
                            handleIdTahunAjaran={handleIdTahunAjaran}
                        />
                    </div>

                </div>

                {/* Tombol Cetak Excel */}
                <button
                    type="button"
                    className="btn box flex items-center justify-center"
                    onClick={exportToExcel}
                >
                    <Lucide icon="Printer" className="w-4 h-4 mr-2" />
                    Cetak Excel
                </button>
            </div>

            {alert && (<Alert className={`${status === 'success' ? 'alert-success' : 'alert-danger'} text-white flex items-center mb-2`}>
                <Lucide icon="AlertOctagon" className="w-6 h-6 mr-2" />{message}
                {alert && (<button type="button" className="btn-close text-white" aria-label="Close" onClick={dismiss}>
                    <Lucide icon="X" className="w-4 h-4" />
                </button>)}
            </Alert>)}
            <div className="intro-y box p-5 mt-5">
                <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
                    <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                        <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">
                            <SearchDaftarMember keyword={keyword} keywordChange={onKeywordChangeHandler} />
                        </div>
                    </div>

                </div>
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarMemberList
                        daftarMember={currentItems}
                        onAfterUpdateAdmin={onAfterUpdateAdmin}
                        setAlert={setAlert}
                        setMessage={setMessage}
                        setStatus={setStatus}
                        nomer={halamanAwal}
                        program={program}
                        idTahunAjaran={idTahunAjaran}
                    />
                </div>
            </div>
            <PaginationDaftarMember total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange} />
        </>
    )
}
