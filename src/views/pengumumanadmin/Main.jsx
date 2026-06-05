import React, {useEffect, useState} from "react";
import {getPengumuman} from "@/utils/api";
import PengumumanGridAdmin from "@/views/pengumumanadmin/PengumumanGridAdmin";
import PaginationPengumuman from "@/views/pengumuman/PeginationPengumuman";
import TambahPengumuman from "@/views/pengumumanadmin/TambahPengumuman";

function Main({ setTitle }) {
    const [dataPengumuman, setDataPengumuman] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [limit, setLimit] = useState(8);
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const currentItems = dataPengumuman.slice(startIndex, endIndex);
    const [tambahPengumumanModal, setTambahPengumumanModal] = useState(false);

    useEffect(() => {
        getPengumuman().then(({ data}) => {
           setDataPengumuman(data);
           setTotalItems(data.length);
        });
    }, []);

    setTitle("Pengumuman");

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    function onAfterUpdateDelete(data) {
        setDataPengumuman(data)
    }

    return (
        <>
            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Pengumuman</h2>
                <div className="w-full sm:w-auto flex mt-4 sm:mt-0">
                    <button className="btn btn-primary shadow-md mr-2"
                    onClick={() => setTambahPengumumanModal(true)}>
                        Buat Pengumuman
                    </button>
                </div>
            </div>
            <PengumumanGridAdmin dataPengumuman={currentItems} onAfterUpdateDelete={onAfterUpdateDelete} />
            <PaginationPengumuman total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange} />
            <TambahPengumuman addPengumuman={tambahPengumumanModal} setAddPengumuman={setTambahPengumumanModal} onAfterUpdateDelete={onAfterUpdateDelete} />
        </>
    );
}

export default Main;
