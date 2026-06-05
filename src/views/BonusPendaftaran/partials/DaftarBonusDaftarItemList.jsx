import React, {useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, ModalFooter, ModalHeader, Tippy} from "@/base-components";
import noFoto from "@/assets/images/noFoto.png";
//import {IMAGE_URL} from "@/utils/api";
import {Link} from "react-router-dom";

import UpdateBonusModal from "@/views/BonusPendaftaran/partials/modalUpdateBonus";
import DeleteBonusModal from "@/views/BonusPendaftaran/partials/deleteBonus";
import formatRupiah from "@/utils/FormatRupiah";

export default function DaftarBonusDaftarItemList({ nomer, id, kdGel ,namaGelombang,thnAjaran,  bonusDaftar, bonusRegistrasi,onAfterUpdateDelete,idItem,panjang,groupGelombang }) {

const [updateBonusModal, setUpdateBonusModal] = useState(false);

const [deleteBonusModal, setDeleteBonusModal] = useState(false);

var nama;

if(idItem == 1){
  nama = 'Reguler';
}else if (idItem == 2) {
    nama = 'Dual Degree Nasional';
}else if (idItem == 3) {
  nama = 'Dual Degree HELP';
}else if (idItem == 4) {
  nama = 'Dual Degree DNUI';
}else{
  nama = 'Pasca Sarjana';

}
console.log(panjang);

    return (
       <>

           <tr>
               <td>{nomer + 1}</td>
               {namaGelombang != 0  ? <td rowspan ={panjang}>{namaGelombang}</td> : ""}
               <td>{nama}</td>
               {thnAjaran != 0  ? <td rowspan ={panjang}>{thnAjaran}</td> : ""}
                <td> { bonusDaftar != null ? formatRupiah(bonusDaftar, "Rp") : 0 }</td>
               <td>{ bonusRegistrasi != null ? formatRupiah(bonusRegistrasi, "Rp"): 0}</td>


               <td>
                     <div className="flex justify-left items-left">
                         <button className="flex items-center mr-2"
                                 onClick={() => setUpdateBonusModal(true)}>
                                  <Lucide icon="CheckSquare" className="w-4 h-4 mr-1" />
                             Edit
                         </button>

                         <button className="flex items-center text-danger"
                                 onClick={() => setDeleteBonusModal(true)}>
                            <Lucide icon="Trash2" className="w-4 h-4 mr-1" /> Hapus
                         </button>

                     </div>
               </td>

               <UpdateBonusModal
                    updateBonusModal={updateBonusModal}
                    setUpdateBonusModal={setUpdateBonusModal}
                    id={id}
                    kdGel={kdGel}
                    namaGel={namaGelombang}
                    idItem={idItem}
                    bonusDaftar={bonusDaftar}
                    bonusRegistrasi={bonusRegistrasi}
                    onAfterUpdate={onAfterUpdateDelete}
                    groupGelombang = {groupGelombang}

                />


                <DeleteBonusModal
                     deleteConfirmationModal={deleteBonusModal}
                     setDeleteConfirmationModal={setDeleteBonusModal}
                     id={id}
                     onAfterDelete={onAfterUpdateDelete}
                 />
           </tr>



       </>
    )
}
