import React, {useState} from "react";
import {Lucide} from "@/base-components";
import UpdateGelombangAdmin from "@/views/BonusGelombang/partials/UpdateGelombangAdmin";
import DeleteGelombangAdmin from "@/views/BonusGelombang/partials/DeleteGelombangAdmin";
import formatRupiah from "@/utils/FormatRupiah";


export default function DaftarGelombangItemList({id, nomer, namaGelombang,thnAjaran ,str_kd_gel,  bonusDaftar, bonusRegistrasi, onAfterUpdateDelete,idItem }) {
    const [updateModal, setUpdateModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);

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

    return (
       <>
           <tr>
               <td>{nomer + 1}</td>
               <td>{nama}</td>
               <td>{thnAjaran}</td>
               <td>{formatRupiah(bonusDaftar, "Rp")}</td>
               <td>{formatRupiah(bonusRegistrasi, "Rp")}</td>
               <td className="table-report__action w-56">

                   <div className="flex justify-center items-center">

                       <button
                           className="flex items-center text-warning whitespace-nowrap ml-2"
                           onClick={() => setUpdateModal(true)}
                       >
                           <Lucide icon="Edit" className="w-4 h-4 mr-1" />{" "}
                           Edit
                       </button>
                       <button
                           className="flex items-center text-danger whitespace-nowrap ml-2"
                           onClick={() => setDeleteModal(true)}
                       >
                           <Lucide icon="Trash" className="w-4 h-4 mr-1" />{" "}
                           Hapus
                       </button>
                   </div>
               </td>
           </tr>

           <UpdateGelombangAdmin
               id={id}
               updateModal={updateModal}
               setUpdateModal={setUpdateModal}
               idGel={str_kd_gel}
               namaGelombang={nama}
               reguler={bonusDaftar}
               inter={bonusRegistrasi}
               onAfterUpdate={onAfterUpdateDelete}
            />

           <DeleteGelombangAdmin
               deleteModal={deleteModal}
               setDeleteModal={setDeleteModal}
               namGelombang={namaGelombang}
               onAfterDelete={onAfterUpdateDelete}
           />
       </>
    )
}
