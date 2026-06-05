import React, {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {getCamaNow, getPdf} from "@/utils/api";
import SearchDaftarUlang from "@/views/DaftarUlang/partials/SearchDaftarUlang";
import PaginationDaftarCama from "@/views/DaftarCama/partials/PaginationDaftarCama";
import DaftarCamaList from "@/views/DaftarCama/partials/DaftarCamaList";
import TahunAjaranDaftarCama from "@/views/DaftarCama/partials/TahunAjaranDaftarCama";
import JurusanDaftarCama from "@/views/DaftarCama/partials/JurusanDaftarCama";
import GelombangDaftarCama from "@/views/DaftarCama/partials/GelombangDaftarCama";
import {Lucide} from "@/base-components";
import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable';

export default function DaftarCama({ setTitle }) {
    const [dataPdf, setDataPdf] = useState([]);
    const [idTahunAjaran, setIdTahunAjaran] = useState(0);
    const [idJurusan, setIdJurusan] = useState(0);
    const [idGelombang, setIdGelombang] = useState(0);
    const [mode, setMode] = useState(false);
    const [idLimit, setIdLimits] = useState(10);
    const [searchParams, setSearchParams] = useSearchParams();
    const [daftarCama, setDaftarCama] = useState([]);

    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [limit, setLimit] = useState(10);

    const startIndex = (currentPage-1) * limit;
    const endIndex = startIndex + limit;
    const currentItems = daftarCama.slice(startIndex, endIndex);


    setTitle('Hasil Rekrut');

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    useEffect(() => {
        getCamaNow().then(({ data }) => {
            setDaftarCama(data)
              setTotalItems(data.length);

        })
    }, []);

    useEffect(() => {
        getPdf().then(({data}) => {
            setDataPdf(data);
        })
    }, []);

    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }


    const filteredDaftarMhs = currentItems.filter((daftarCama) => {
        return daftarCama.str_nm_cm.toLowerCase().includes(
            keyword.toLowerCase()
        );
    })

    function handleIdJurusan(event) {
        setIdJurusan(event.target.value);
    }

    function handleIdTahunAjaran(event) {
        setIdTahunAjaran(event.target.value);
    }

    function handleIdGelombang(event) {
        setIdGelombang(event.target.value);
    }



    const halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;

    return (
        <>

            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Daftar Cama</h2>

            </div>
            <div className="intro-y box p-5 mt-5">
                <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
                    <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                        <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">
                            <SearchDaftarUlang keyword={keyword} keywordChange={onKeywordChangeHandler} />
                            <TahunAjaranDaftarCama handleIdTahunAjaran={handleIdTahunAjaran} />
                            <JurusanDaftarCama handleJurusan={handleIdJurusan} />
                            <GelombangDaftarCama handleGelombang={handleIdGelombang} />
                        </div>
                    </div>
                </div>
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarCamaList daftarCama={filteredDaftarMhs} nomer={halamanAwal}/>
                </div>
            </div>
            <PaginationDaftarCama  total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange} />
        </>
    )
}
