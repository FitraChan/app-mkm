import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getCama, getPdf } from "@/utils/api";
import SearchDaftarUlang from "@/views/DaftarUlang/partials/SearchDaftarUlang";
import PaginationDaftarMahasiswa from "@/views/DaftarMahasiswa/partials/PaginationDaftarMahasiswa";
import DaftarMahasiswaList from "@/views/DaftarMahasiswa/partials/DaftarMahasiswaList";
import TahunAjaranDaftarMahasiswa from "@/views/DaftarMahasiswa/partials/TahunAjaranDaftarMahasiswa";
import JurusanDaftarMahasiswa from "@/views/DaftarMahasiswa/partials/JurusanDaftarMahasiswa";
import GelombangDaftarMahasiswa from "@/views/DaftarMahasiswa/partials/GelombangDaftarMahasiswa";

import Program from "@/views/DaftarMahasiswa/partials/S1danS2";

import { Lucide } from "@/base-components";
import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable';

export default function DaftarMahasiswa({ setTitle }) {
    const [dataPdf, setDataPdf] = useState([]);
    const [idTahunAjaran, setIdTahunAjaran] = useState(0);
    const [idJurusan, setIdJurusan] = useState(0);
    const [idGelombang, setIdGelombang] = useState(0);

    const [program, setProgram] = useState(0);


    const [mode, setMode] = useState(false);
    const [idLimit, setIdLimits] = useState(10);
    const [searchParams, setSearchParams] = useSearchParams();
    const [daftarMhs, setDaftarMhs] = useState([]);
    const [itemsPerPage] = useState(5);


    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [limit, setLimit] = useState(10);

    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;


    setTitle('Hasil Rekrut');

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    useEffect(() => {
        getCama(idTahunAjaran, idJurusan, idGelombang, program).then(({ data }) => {

            console.log('getCama',data);
            

            setDaftarMhs(data)
            setTotalItems(data.length);

        })
    }, [idTahunAjaran, idJurusan, idGelombang,program]);

    useEffect(() => {
        getPdf(program).then(({ data }) => {

            //console.log('pdf',data);
            
            setDataPdf(data);
        })
    }, [program]);

    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }


    const filteredDaftarMhs = daftarMhs.filter((daftarMahasiswa) => {
        return daftarMahasiswa.str_nama.toLowerCase().includes(
            keyword.toLowerCase()
        );
    })

    const currentItems = keyword ? filteredDaftarMhs.slice(0, endIndex) : filteredDaftarMhs.slice(startIndex, endIndex);


    function handleIdJurusan(event) {
        setIdJurusan(event.target.value);
    }

    function handleIdTahunAjaran(event) {


        setIdTahunAjaran(event.target.value);
    }

    function handleIdGelombang(event) {
        setIdGelombang(event.target.value);
    }


    function handleProgram(event) {
        setProgram(event.target.value);
    }

    const handlePdfDownload = () => {

        console.log('pdf',dataPdf);
        
        const pdf = new jsPDF();

        autoTable(pdf, {
            head: [['gelombang', 'aplikan', 'cama', 'mahasiswa']],
            body: dataPdf.map((data) => [data.str_kd_group_gel, data.jumlah_aplikan, data.jumlah_cama, data.jml_mahasiswa]),
            tableWidth: '100%'
        });

        pdf.text("Daftar Calon Mahasiswa", 13, 10);

        pdf.save('member.pdf');
    }

    const halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;

    const paginate = pageNumber => {
        if (pageNumber >= 1 && pageNumber <= Math.ceil(filteredDaftarMhs.length / itemsPerPage)) {
            setCurrentPage(pageNumber);
        }
    };



    return (
        <>

            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Daftar Cama</h2>
                <button
                    type="button"
                    className="btn box mr-2 flex items-center ml-auto sm:ml-0"
                    onClick={handlePdfDownload}
                >
                    <Lucide icon="Printer" className="w-4 h-4 mr-2" /> Cetak
                </button>
            </div>
            <div className="intro-y box p-5 mt-5">
                <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
                    <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                        <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">
                            <SearchDaftarUlang keyword={keyword} keywordChange={onKeywordChangeHandler} />
                            <TahunAjaranDaftarMahasiswa handleIdTahunAjaran={handleIdTahunAjaran} />
                            {/* <JurusanDaftarMahasiswa handleJurusan={handleIdJurusan} />
                            <GelombangDaftarMahasiswa handleGelombang={handleIdGelombang} /> */}
                            <Program handleProgram={handleProgram} />

                        </div>
                    </div>
                </div>
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarMahasiswaList daftarMahasiswa={currentItems} nomer={halamanAwal} program={program} />
                </div>
            </div>

            <PaginationDaftarMahasiswa
                total={filteredDaftarMhs.length}
                limit={limit}
                currentPage={currentPage}

                paginate={paginate} />
        </>
    )
}
