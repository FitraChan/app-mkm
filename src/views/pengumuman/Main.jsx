import {useEffect, useState} from "react";
import PengumumanGrid from "@/views/pengumuman/PengumumanGrid";
import {getPengumuman} from "@/utils/api";
import PaginationPengumuman from "@/views/pengumuman/PeginationPengumuman";

function Main({ setTitle }) {
    const [dataPengumuman, setDataPengumuman] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [limit, setLimit] = useState(8);
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const currentItems = dataPengumuman.slice(startIndex, endIndex);

    useEffect(() => {
        getPengumuman().then(({ data }) => {
            setDataPengumuman(data);
            setTotalItems(data.length);
        })
    }, []);

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    setTitle("Pengumuman");

    return (
        <>
            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Pengumuman</h2>
            </div>
            <PengumumanGrid dataPengumuman={currentItems} />
            <PaginationPengumuman total={totalItems} limit={limit} currentPage={currentPage} onPageChange={handlePageChange}/>
        </>
    );
}

export default Main;
