import React, {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {getFeePendaftaran} from "@/utils/api";
import 'jspdf-autotable';
import DaftarBonusDaftarList from "@/views/BonusPendaftaran/partials/DaftarBonusDaftarList";
import PaginationBonusDaftar from "@/views/BonusPendaftaran/partials/PaginationBonusDaftar";

export default function DaftarBonusDaftar({ setTitle }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const [daftarMbm, setDaftarMbm] = useState([]);

    const [tahunAjaran, setTahunAjaran] = useState('');

    const [namaGelombang, setNamaGelombang] = useState('');

    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [limit, setLimit] = useState(10);

    const startIndex = (currentPage-1) * limit;
    const endIndex = startIndex + limit;
    const currentItems = daftarMbm.slice(startIndex, endIndex);


    setTitle('Master Bonus');

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    useEffect(() => {
        getFeePendaftaran().then(({ data }) => {

          
            

            setDaftarMbm(data)
            setTotalItems(data[0].bonus.length);
        })
    }, []);



    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

    // const filteredDaftarMbm = currentItems.filter((daftarBonusDaftar) => {
    //     // return daftarBonusDaftar.str_kd_gel.toLowerCase().includes(
    //     //     keyword.toLowerCase()
    //     // );
    // });

    async function onAfterAddUpdateDelete(data) {
         setDaftarMbm(data);
     }

    const halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;


    return (
        <>
            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Bonus Pendaftaran</h2>
            </div>
            <div className="intro-y box p-5 mt-5">
                <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
                    <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                        <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">

                       </div>
                    </div>

                </div>
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarBonusDaftarList
                        nomer={halamanAwal}
                        daftarBonusDaftar={daftarMbm}
                        onAfterAddUpdateDelete={onAfterAddUpdateDelete}

                        />
                </div>
            </div>
            <PaginationBonusDaftar  total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange} />
        </>
    )
}
