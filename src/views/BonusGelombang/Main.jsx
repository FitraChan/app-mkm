import React, {useEffect, useState} from "react";
import {getFeeGelombang} from "@/utils/api";
import {useSearchParams} from "react-router-dom";

import 'jspdf-autotable';
import DaftarGelombangListAdmin from "@/views/BonusGelombang/partials/DaftarGelombang";
import {Lucide} from "@/base-components";
import TambahGelombangAdmin from "@/views/BonusGelombang/partials/TambahGelombangAdmin";
import PaginationGelombangAdmin from "@/views/BonusGelombang/partials/PaginationGelombangAdmin";

export default function DaftarGelombangAdmin({ setTitle }) {
  const [searchParams, setSearchParams] = useSearchParams();

    const [daftarGelombang, setDaftarGelombang] = useState([]);
    const [addModal, setAddModal] = useState(false);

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
    const currentItems = daftarGelombang.slice(startIndex, endIndex);

    setTitle("Bonus Gelombang");

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    useEffect(() => {
        getFeeGelombang().then(({ data }) => {

        //  console.log(data);
          setNamaGelombang(data[0].str_nm_gel);
          setTahunAjaran(data[0].str_thn_ajaran);
         setDaftarGelombang(data[0].bonus);
         setTotalItems(data[0].bonus.length);
        })
    }, []);

    function onAddModalHandler() {
        setAddModal(true)
    }



    function onAfterUpdateDelete(data) {


        setDaftarGelombang(data);
    }

    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

    const filteredDaftarGelombang = currentItems.filter((daftarBonusGelombang) => {
//console.log(daftarBonusGelombang);

        return daftarBonusGelombang.str_kd_gel.toLowerCase().includes(
            keyword.toLowerCase()
        );
    });

    const halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;


    return (
        <>

            <button className="btn btn-primary shadow-md mr-2 mt-5" onClick={onAddModalHandler}>
                <Lucide icon="Plus" className="w-4 h-4 mr-2" /> Tambah
            </button>
            <TambahGelombangAdmin addModal={addModal} setAddModal={setAddModal} />
            <div className="intro-y box p-5 mt-5">
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarGelombangListAdmin nomer={halamanAwal} daftarMember={filteredDaftarGelombang} onAfterUpdateDelete={onAfterUpdateDelete}
                      namaGelombang = {namaGelombang}
                      tahunAjaran = {tahunAjaran}
                     />
                </div>
            </div>

            <PaginationGelombangAdmin total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange} />
            </>
    )
}
