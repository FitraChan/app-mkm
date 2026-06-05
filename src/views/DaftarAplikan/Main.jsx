import React, {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {getAplikan} from "@/utils/api";
import 'jspdf-autotable';
import SearchDaftarAplikan from "@/views/DaftarAplikan/partials/SearchDaftarAplikan";
import PaginationDaftarAplikan from "@/views/DaftarAplikan/partials/PaginationDaftarAplikan";
import DaftarAplikanList from "@/views/DaftarAplikan/partials/DaftarAplikanList";
import TahunAjaranDaftarAplikan from "@/views/DaftarAplikan/partials/TahunAjaranDaftarAplikan";
import JurusanDaftarAplikan from "@/views/DaftarAplikan/partials/JurusanDaftarAplikan";
import GelombangDaftarAplikan from "@/views/DaftarAplikan/partials/GelombangDaftarAplikan";



import {Alert, Lucide} from "@/base-components";


export default function DaftarAplikan({ setTitle }) {
    const [alert, setAlert] = useState(false);
    const [status, setStatus] = useState('');
    const [message, setMessage] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const [daftarMbm, setDaftarMbm] = useState([]);
    const [idTahunAjaran, setIdTahunAjaran] = useState(0);
    const [idJurusan, setIdJurusan] = useState(0);
    const [idGelombang, setIdGelombang] = useState(0);
    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [limit, setLimit] = useState(8);

    const startIndex = (currentPage-1) * limit;
    const endIndex = startIndex + limit;
    const currentItems = daftarMbm.slice(startIndex, endIndex);


    setTitle('Daftar Aplikan');

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    useEffect(() => {
        getAplikan().then(({ data }) => {
            setDaftarMbm(data);
            setTotalItems(data.length);
        });
    }, []);



    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

    const filteredDaftarMbm = currentItems.filter((daftarAplikan) => {
        return daftarAplikan.str_nm_aplikan.toLowerCase().includes(
            keyword.toLowerCase()
        );
    });

    function onAfterUpdateAdmin(data) {
        setDaftarMbm(data);
    }

    function dismiss() {
        setAlert(false);
    }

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
            <h2 className="text-lg font-medium mr-auto">Daftar Aplikan</h2>

        </div>
        <div className="intro-y box p-5 mt-5">
            <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
                <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                    <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">
                        <SearchDaftarAplikan keyword={keyword} keywordChange={onKeywordChangeHandler} />
                        <TahunAjaranDaftarAplikan handleIdTahunAjaran={handleIdTahunAjaran} />
                        <JurusanDaftarAplikan handleJurusan={handleIdJurusan} />
                        <GelombangDaftarAplikan handleGelombang={handleIdGelombang} />
                    </div>
                </div>
            </div>
            <div className="overflow-x-auto scrollbar-hidden">
                <DaftarAplikanList daftarAplikan={filteredDaftarMbm} nomer={halamanAwal}/>
            </div>
        </div>
        <PaginationDaftarAplikan  total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange} />
        </>
    )
}
