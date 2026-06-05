import {useEffect, useState} from "react";
import {getDownload} from "@/utils/api";
import {Lucide} from "@/base-components";

function Main({ setTitle }) {
    const [dataDownload, setDataDownload] = useState([]);


    useEffect(() => {

    }, []);

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    setTitle("Download");

  

    return (
        <>
            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
            <a className="btn btn-warning text-white shadow-md mr-2" href="https://pembayaran.stikom-bali.ac.id/api/api/downloadFile">
                Cetak
                <Lucide icon="Book" className="w-4 h-4 ml-0.5" />
            </a>
            </div>

        </>
    );
}

export default Main;
