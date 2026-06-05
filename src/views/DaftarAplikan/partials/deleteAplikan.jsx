import React, {useRef, useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, Notification} from "@/base-components";
//import {getTahunAjaran} from "@/utils/api";
import {deleteMbcAplikan, getAnggota} from "@/utils/api";

export default function DeleteAplikan({deleteConfirmationModal, setDeleteConfirmationModal, id, onAfterDelete}) {
//console.log('modal');

   const [loading, setLoading] = useState(false);
  const notificationWithActions = useRef();
   const [message, setMessage] = useState('');


    const onSubmitEventHandler = async (event) => {
      event.preventDefault();
    //  setLoading(true);

      try {
         const response = await deleteMbcAplikan(id);
           const { data } = await getAnggota();


           onAfterDelete(data);
              setMessage(response);
              setLoading(false);
        // setMessage(response);
      }catch (error) {
          alert(error);
      }finally {
            setLoading(false)
            notificationWithActions.current.showToast();
            setDeleteConfirmationModal(false);
      }

  }

    return (
        <>
        <Modal show={deleteConfirmationModal} onHidden={() => setDeleteConfirmationModal(false)}>
           <ModalBody className="p-0">
               <div className="p-5 text-center">
                   <Lucide icon="XCircle" className="w-16 h-16 text-danger mx-auto mt-3" />
                   <div className="text-3xl mt-5">Are you sure?{id}</div>
                   <div className="text-slate-500 mt-2">
                       Do you really want to delete these records? <br />
                       This process cannot be undone.
                   </div>
               </div>
               <div className="px-5 pb-8 text-center">
                   <button type="button"
                           onClick={() => setDeleteConfirmationModal(false)}
                           className="btn btn-outline-secondary w-24 mr-1"
                   >
                       Cancel
                   </button>
                   <button type="button" className="btn btn-danger w-24"
                    onClick={onSubmitEventHandler}
                   >
                       {loading && (
                           <LoadingIcon icon="oval" color="white" className="h-3 mb-1 mt-1" />)}
                       {!loading && "Delete"}
                   </button>
               </div>
           </ModalBody>
       </Modal>

       <Notification getRef={(el)=> {
           notificationWithActions.current = el;
       }}
                     className="flex"
       >
           <Lucide icon="HardDrive" />
           <div className="ml-4 mr-4">
               <div className="font-medium">Data Berhasil dihapus</div>
               <div className="text-slate-500 mt-1">
                   {message}
               </div>

           </div>
       </Notification>


        </>
    )
}
