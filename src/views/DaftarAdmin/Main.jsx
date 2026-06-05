import React, {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {getAnggota} from "@/utils/api";
import 'jspdf-autotable';
import SearchDaftarAdmin from "@/views/DaftarAdmin/partials/SearchDaftarAdmin";
import PaginationDaftarAdmin from "@/views/DaftarAdmin/partials/PaginationDaftarAdmin";
import DaftarAdminList from "@/views/DaftarAdmin/partials/DaftarAdminList";
import {Alert, Lucide} from "@/base-components";
import { getAdmin } from "../../utils/api";


export default function DaftarAdmin({ setTitle }) {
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
    const [limit, setLimit] = useState(15);

    const startIndex = (currentPage-1) * limit;
    const endIndex = startIndex + limit;
    const currentItems = daftarMbm.slice(startIndex, endIndex);


    setTitle('Daftar Admin');

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    useEffect(() => {
        getAdmin().then(({ data }) => {

          //  console.log('data', data);
            setDaftarMbm(data);
            setTotalItems(data.length);
        });
    }, []);



    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

    const filteredDaftarMbm = currentItems.filter((daftarAdmin) => {
        return daftarAdmin.name.toLowerCase().includes(
            keyword.toLowerCase()
        );
    });

    console.log('filteredDaftarMbm', filteredDaftarMbm);

    function onAfterUpdateAdmin(data) {
        setDaftarMbm(data);
    }

    function dismiss() {
        setAlert(false);
    }

    const halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;

    return (
        <>

            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Daftar Admin</h2>
            </div>

            {alert && (<Alert className={`${status === 'success' ? 'alert-success' : 'alert-danger'} text-white flex items-center mb-2`}>
                <Lucide icon="AlertOctagon" className="w-6 h-6 mr-2" />{message}
                {alert && ( <button type="button" className="btn-close text-white" aria-label="Close" onClick={dismiss}>
                    <Lucide icon="X" className="w-4 h-4" />
                </button>)}
            </Alert>)}
            <div className="intro-y box p-5 mt-5">
                <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
                    <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                        <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">
                            <SearchDaftarAdmin keyword={keyword} keywordChange={onKeywordChangeHandler} />
                       </div>
                    </div>

                </div>
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarAdminList
                        daftarAdmin={filteredDaftarMbm}
                        onAfterUpdateAdmin={onAfterUpdateAdmin}
                        setAlert={setAlert}
                        setMessage={setMessage}
                        setStatus={setStatus}
                        nomer={halamanAwal}
                    />
                </div>
            </div>
            <PaginationDaftarAdmin  total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange} />
        </>
    )
}
