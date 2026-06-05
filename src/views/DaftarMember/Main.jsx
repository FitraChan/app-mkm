import React, {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {getAnggota} from "@/utils/api";
import 'jspdf-autotable';
import SearchDaftarMember from "@/views/DaftarMember/partials/SearchDaftarMember";
import PaginationDaftarMember from "@/views/DaftarMember/partials/PaginationDaftarMember";
import DaftarMemberList from "@/views/DaftarMember/partials/DaftarMemberList";
import {Alert, Lucide} from "@/base-components";
import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';


export default function DaftarMember({ setTitle }) {
    const [dataPdf, setDataPdf] = useState([]);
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
    const [limit, setLimit] = useState(8);

    const startIndex = (currentPage-1) * limit;
    const endIndex = startIndex + limit;



    setTitle('Daftar Member');

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    useEffect(() => {
        getAnggota().then(({ data }) => {
            setDaftarMbm(data);
            setTotalItems(data.length);
        });
    }, []);



    async function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

   const filteredDaftarMbm = daftarMbm.filter((daftarMember) => {
    const keywordLower = keyword.toLowerCase();

    return (
        daftarMember.name.toLowerCase().includes(keywordLower) ||
        daftarMember.email.toLowerCase().includes(keywordLower)
    );
});

    const currentItems = keyword ? filteredDaftarMbm.slice(0, endIndex) :  filteredDaftarMbm.slice(startIndex, endIndex);

    function onAfterUpdateAdmin(data) {
        setDaftarMbm(data);
    }

    function dismiss() {
        setAlert(false);
    }

    const halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;


    const paginate = pageNumber => {
     if (pageNumber >= 1 && pageNumber <= Math.ceil(filteredDaftarMbm.length / 5)) {
       setCurrentPage(pageNumber);
     }
   };

   const handlePdfDownload = () => {
       const pdf = new jsPDF();
       pdf.setFontSize(18); // Besarkan ukuran font
       pdf.text("Daftar Member", pdf.internal.pageSize.getWidth() / 2, 15, { align: 'center' });
       autoTable(pdf,{
           head: [['No',  'Nama Lengkap', 'Email', 'No Hp']],
           body: daftarMbm.map((data, index) => [ index + 1,  data.name, data.email, data.no_hp]),
           tableWidth: '100%',
           startY: 25,
       });



       pdf.save('member.pdf');
   }

   const exportToExcel = () => {
    // Pastikan ada data sebelum mengekspor
        if (daftarMbm.length === 0) {
          alert("No data available to export");
          return;
        }

        // Membuat worksheet dari data JSON
      //  const ws = XLSX.utils.json_to_sheet(daftarMbm);

      const header = [["No", "Nama", "Email", "No Hp"]];
      const rows =   daftarMbm.map((data, index) => [ index + 1,  data.name, data.email, data.no_hp]);



      const ws = XLSX.utils.aoa_to_sheet([...header, ...rows], { origin: "A2" });
        XLSX.utils.sheet_add_aoa(ws, [["LAPORAN DATA MEMBER"]], { origin: "A1" });

        // Membuat workbook dari worksheet
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

        // Menyimpan dan mengunduh file Excel
        XLSX.writeFile(wb, "data_member.xlsx");
  };

    return (
        <>

            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Daftar Member</h2>

                <button
                    type="button"
                    className="btn box mr-2 flex items-center ml-auto sm:ml-0"
                    onClick={handlePdfDownload}
                >
                    <Lucide icon="Printer" className="w-4 h-4 mr-2" /> Cetak PDf
                </button>


                <button
                    type="button"
                    className="btn box mr-2 flex items-center ml-auto sm:ml-0"
                    onClick={exportToExcel}
                >
                    <Lucide icon="Printer" className="w-4 h-4 mr-2" /> Cetak Excel
                </button>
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
                            <SearchDaftarMember keyword={keyword} keywordChange={onKeywordChangeHandler} />
                       </div>
                    </div>

                </div>
                <div className="overflow-x-auto scrollbar-hidden">
                    <DaftarMemberList
                        daftarMember={currentItems}
                        onAfterUpdateAdmin={onAfterUpdateAdmin}
                        setAlert={setAlert}
                        setMessage={setMessage}
                        setStatus={setStatus}
                        nomer={halamanAwal}
                        limit={limit}
                        paginate={paginate}
                        currentPage={currentPage}
                        total={totalItems}

                    />
                </div>
            </div>

        </>
    )
}
