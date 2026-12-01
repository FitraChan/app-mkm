import React, {useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, ModalFooter, ModalHeader, Tippy} from "@/base-components";
import noFoto from "@/assets/images/noFoto.png";
//import {IMAGE_URL} from "@/utils/api";
import {Link} from "react-router-dom";
import jsPDF from "jspdf";
import {parseInt} from "lodash";
import {showFormattedDate} from "@/utils/FormatTanggal";
import {rupiah} from "@/utils/currency";
import postedAt from "@/utils/PostedAt";
import formatRupiah from "@/utils/FormatRupiah";


export default function DaftarMahasiswaItemList({ nomer, id, namaLengkap, tahun, jurusan, email, status, total, tglDaftar, gelombang,bonusDaftarReg,bonusGelombangReg, bonusDaftarInter,bonusGelombangInter,pendaftaran }) {
    const tahunAjaran = tahun === null ? "": tahun.split("/")[0];
    const [detailModal, setDetailModal] = useState(false);

   //console.log('bnsGelombang',bonusGelombangReg);
   

    const bnsGelombang = bonusGelombangReg === undefined ? "0":bonusGelombangReg;
    const bnsDaftar = bonusDaftarReg === undefined ? "0":bonusDaftarReg;

    const state = () => {
        let state;
        if(status == null || status == 0){
            state = 'Aplikan';
        }else if (status.mahasiswa == null) {
            state = 'Cama';
        }else{

         
            
            state = 'Mahasiswa';
        }
        if(status != ''){
                        state = 'Mahasiswa';


        }

        return state;
    }
    return (
       <>
           <tr>
               <td>{nomer + 1}</td>
               <td>{namaLengkap}</td>
                                 
              <td>{state()}</td>

               <td>
                   <div>
                       <button className="btn btn-primary py-1 px-2 mr-2"
                               onClick={() => setDetailModal(true)}>
                           Detail
                       </button>
                   </div>
               </td>
           </tr>

           <Modal size="modal-xl" show={detailModal} onHidden={() => setDetailModal(false)}>
               <ModalHeader>
                   <h2 className="font-medium text-base mr-auto">
                      Detail {namaLengkap}
                   </h2>
               </ModalHeader>
               <ModalBody className="p-10 text-center">
                   <div className="intro-y box overflow-hidden mt-5">
                       <div className="flex flex-col lg:flex-row pt-10 px-5 sm:px-20 sm:pt-20 lg:pb-20 text-center sm:text-left">
                           <div className="font-semibold text-primary text-3xl">{namaLengkap}</div>
                       </div>

                       <div className="flex flex-col lg:flex-row border-b px-5 sm:px-20 pt-10 pb-10 sm:pb-20 text-center sm:text-left mt-5">
                           <div>
                               <div className="text-base text-slate-500">Detail</div>
                               <div className="text-lg font-medium text-primary mt-2">
                                   Email : {email}
                               </div>
                               <div className="mt-1">Jurusan : {jurusan}</div>
                               <div className="mt-2">Status : {state()}</div>
                               <div className="mt-2">Tanggal : {showFormattedDate(tglDaftar)}</div>
                               <div className="mt-2">Gelombang : {gelombang}</div>
                               <div className="mt-2">Tanggal Transaksi : {pendaftaran}</div>
                           </div>
                       </div>
                       <div className="px-5 sm:px-20 pb-10 sm:pb-20 flex flex-col-reverse sm:flex-row">
                           <div className="text-center sm:text-left mt-10 sm:mt-15">
                               <div className="text-base text-slate-500">Bonus Gelombang</div>
                               <div className="text-xl text-primary font-medium mt-2">{formatRupiah(bnsGelombang.toString(), "Rp")}</div>
                           </div>
                           <div className="text-center sm:text-right sm:ml-auto mt-10 sm:mt-15">
                               <div className="text-base text-slate-500">Bonus Daftar</div>
                               <div className="text-xl text-primary font-medium mt-2">
                                   {formatRupiah(
    bnsDaftar?.toString() ?? "0",
    "Rp"
)}
                               </div>
                           </div>
                       </div>
                   </div>
               </ModalBody>
               <ModalFooter>
                   <button type="button"
                           className="btn btn-outline-secondary w-20 mr-1"
                           onClick={() => setDetailModal(false)}
                   >
                       Tutup
                   </button>
               </ModalFooter>
           </Modal>
       </>
    )
}
