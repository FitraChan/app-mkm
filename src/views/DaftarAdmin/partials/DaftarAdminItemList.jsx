import React, { useState} from "react";
import {LoadingIcon, Lucide, Tippy} from "@/base-components";
import {getAnggota} from "@/utils/api";
import {Link} from "react-router-dom";
import DeleteAdminModal from "@/views/DaftarAdmin/partials/deleteAdmin";
import logoStikom from "@/assets/images/logostikom.png"

export default function DaftarAdminItemList({ nomer, id, namaLengkap, foto, email, alamat, noHp, onAfterUpdateAdmin, setAlert, setMessage, setStatus}) {
    const [loading, setLoading] = useState(false);
    const [deleteAdminModal, setDeleteAdminModal] = useState(false);

    // const onSubmitEventHandler = async (event) => {
    //    event.preventDefault();
    //    setLoading(true);

    //    try {
    //        await updateAdminToAdmin(id);
    //        setMessage(`sukses update to admin ${namaLengkap}`);
    //        setStatus('success');
    //    }catch (error) {
    //         setMessage(error);
    //    }finally {
    //        setLoading(false);
    //        setAlert(true);
    //        getAnggota().then(({ data }) => {
    //            onAfterUpdateAdmin(data);
    //        });
    //    }
    // }

    return (
       <>
           <tr>
               <td>{nomer + 1}</td>
               <td>
                   <div className="flex items-center">
                       <div className="w-10 h-10 image-fit zoom-in">
                           <Tippy
                               tag="img"
                               alt="Midone - HTML Admin Template"
                               className="rounded-lg border-2 border-white shadow-md tooltip"
                               src={foto === undefined || foto === null ? logoStikom : foto}
                               content={`Uploaded at ${namaLengkap}`}
                           />
                       </div>
                       <a
                           href=""
                           className="font-medium whitespace-nowrap ml-4"
                       >
                           {namaLengkap}
                       </a>
                   </div>
               </td>
               <td>{email}</td>
               <td>{noHp}</td>
               <td>
                   <div className="ml-auto">
                   

                      

                       <button className="btn btn-primary text-white shadow-md"
                               onClick={() => setDeleteAdminModal(true)}>
                           Hapus <Lucide icon="Trash2" className="w-4 h-4 mr-1" />
                       </button>


                   </div>
               </td>
               <DeleteAdminModal
                    deleteConfirmationModal={deleteAdminModal}
                    setDeleteConfirmationModal={setDeleteAdminModal}
                    id={id}
                    onAfterDelete={onAfterUpdateAdmin}
                />
           </tr>
       </>
    )
}
