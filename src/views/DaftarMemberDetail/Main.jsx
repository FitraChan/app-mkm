import React, {useEffect, useState} from "react";
import {Link, useParams, useSearchParams} from "react-router-dom";
import {getMemberAdminDetail} from "@/utils/api";
import 'jspdf-autotable';
import SearchDaftarMemberDetail from "@/views/DaftarMemberDetail/partials/SearchDaftarMemberDetail";
import DaftarMemberDetailList from "@/views/DaftarMemberDetail/partials/DaftarMemberDetailList";
import PaginationDaftarMemberDetail from "@/views/DaftarMemberDetail/partials/PaginationDaftarMemberDetail";



export default function DaftarMemberDetail({ setTitle }) {
    const {id} = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const [daftarMbm, setDaftarMbm] = useState([]);
    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [limit, setLimit] = useState(8);

    const startIndex = (currentPage-1) * limit;
    const endIndex = startIndex + limit;
    const currentItems = daftarMbm.slice(startIndex, endIndex);


    setTitle('Detail');

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    useEffect(() => {
        getMemberAdminDetail(id).then(({ data }) => {
            if(data.length === 0) {
                setDaftarMbm([]);
            } else {
                setDaftarMbm(data);
            }

        })
    }, []);



    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

    const filteredDaftarMbm = currentItems.filter((daftarMember) => {
        return daftarMember.str_nm_aplikan.toLowerCase().includes(
            keyword.toLowerCase()
        );
    });


    return (
        <>
            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <button className="btn btn-primary w-24 mr-1 mb-2"><Link to={"/"} >Kembali</Link></button>
                <h2 className="text-lg font-medium ml-auto mr-5">Hasil Rekrut</h2>
            </div>

            <div className="intro-y box p-5 mt-5">
                <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
                    <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                        <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">
                            <SearchDaftarMemberDetail keyword={keyword} keywordChange={onKeywordChangeHandler} />
                       </div>
                    </div>

                </div>
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarMemberDetailList daftarMember={filteredDaftarMbm} />
                </div>
            </div>
            <PaginationDaftarMemberDetail  total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange} />
        </>
    )
}
