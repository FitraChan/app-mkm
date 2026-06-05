import React, {useEffect, useState} from "react";
import {Lucide, Modal, ModalBody} from "@/base-components";
import {getBonusPdfDetail, getDetailBonus} from "@/utils/api";
import DetailBonus from "@/views/BonusMember/partials/DetailBonus";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {parseInt} from "lodash";
import formatRupiah from "@/utils/FormatRupiah";
import {rupiah} from "@/utils/currency";


export default function BonusList({ bonus,program}) {
    const [detailModal, setDetailModal] = useState(false);
    const [detailBonus, setDetailBonus] = useState([]);
    const [detailBonusPdf, setDetailBonusPdf] = useState([]);

    useEffect(() => {
    //if (!bonus?.gelombang) return;

    getDetailBonus(bonus.gelombang, program).then(({ data }) => {

       // console.log('data',data);
        
        setDetailBonus(data);
    });

    getBonusPdfDetail(program).then(({ data }) => {
        //console.log('setPdf', data);
        setDetailBonusPdf(data);
    });

}, [program, bonus?.gelombang]);


    const handlePdfDonwload = () => {
                    
        const pdf = new jsPDF();
        autoTable(pdf, {
            head: [['nomer', 'gelombang', 'nama','bonus']],
            body: detailBonus.map((detailBonus, index) => [index + 1, program == 2 ? detailBonus?.gelombang ? detailBonus?.gelombang.str_nm_gel : ''   :    detailBonus?.aplikan?.gelombang ? detailBonus?.aplikan?.gelombang?.str_nm_gel : '', program == 2 ? detailBonus?.str_nm_cm :    detailBonus?.aplikan?.str_nm_aplikan, program == 2 ? detailBonus.bonus_gelombang_reg == 0 ? parseInt(detailBonus.bonus_daftar_reg.bonus_daftar ?? 0) : parseInt(detailBonus.bonus_gelombang_reg.bonus_registrasi)  : detailBonus?.aplikan?.bonus_gelombang_reg == 0 ? 0 :  parseInt(detailBonus?.aplikan?.bonus_gelombang_reg.bonus_registrasi ?? 0)]),
            tableWidth: '100%'
        });


        pdf.text("Daftar Bonus", 13, 10);

        pdf.save('bonus.pdf');
    }

//console.log('Bonus', bonus);

    return (
       <>
           <tr>

               <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                   {bonus.thn_ajaran}
               </td>
               <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                   {bonus.gelombang}
               </td>
               <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                   {  program == 2  ? formatRupiah(bonus.bonus_daftar_mahasiswa.toString(), "Rp ") :   formatRupiah(bonus.bonus_daftar_mahasiswa.toString(), "Rp ")}
               </td>
               <td className="lg:text-center border-b dark:border-darkmode-400 w-32 font-medium">
                   <button className="btn btn-primary shadow-md mr-2" onClick={() => setDetailModal(true)}>
                       Detail
                       <Lucide icon="ChevronUp" className="w-4 h-4 ml-0.5" />
                   </button>
                   <button className="btn btn-warning text-white shadow-md mr-2" onClick={handlePdfDonwload}>
                       Cetak
                       <Lucide icon="Book" className="w-4 h-4 ml-0.5" />
                   </button>
               </td>
           </tr>

           <Modal size="modal-xl" show={detailModal} onHidden={()=> {
               setDetailModal(false);
           }}
           >
               <ModalBody className="p-5 text-center">
                   <a onClick={()=> {
                       setDetailModal(false);
                   }}
                      className="absolute right-0 top-0 mt-3 mr-3"
                      href="#"
                   >
                       <Lucide icon="X" className="w-8 h-8 text-slate-400" />
                   </a>
                   <div className=" sm:px-5 py-10 sm:py-20">
                       <div className="overflow-x-auto">
                           <table className="table">
                               <thead>
                               <tr>
                                   <th className="border-b-2 dark:border-darkmode-400 whitespace-nowrap">
                                       NAMA
                                   </th>
                                   <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                      EMAIL
                                   </th>
                                   <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                       GELOMBANG
                                   </th>
                                   
                                   <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                       FEE GELOMBANG
                                   </th>

                                   <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                       TANGGAL DAFTAR
                                   </th>
                                   <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                       SUB TOTAL
                                   </th>

                               </tr>
                               </thead>
                               <tbody>
                               {
                                   detailBonus.map((data) => (
                                       <DetailBonus detailBonus={data} program={program}/>
                                   ))
                               }
                               </tbody>
                           </table>
                       </div>
                   </div>
               </ModalBody>
           </Modal>
       </>
    )
}
