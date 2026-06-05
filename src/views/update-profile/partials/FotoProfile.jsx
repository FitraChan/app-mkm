import React, {useRef, useState,useEffect} from "react";
import {LoadingIcon, Lucide, Notification, Tippy} from "@/base-components";
import {getUserLogged, putFotoProfile} from "@/utils/api";

export default function FotoProfile({ foto, onAfterUpdateFoto }) {
    const [loading, setLoading] = useState(false);
    const [photo, setPhoto] = useState("");
    
    const successNotification = useRef();
    const [message, setMessage] = useState('');


      useEffect(() => {
            if (foto) {    
                setPhoto(foto || "");
              
            }
        }, [foto]);

    const handleFileUpload = async event => {
        event.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData();

            console.log(event.target.files[0]);
            formData.append('foto',event.target.files[0]);
            await putFotoProfile(formData);
            const { data } = await getUserLogged();
            onAfterUpdateFoto(data);
        }catch (error) {
          //  alert(error.message);
        }finally {
            setLoading(false);
            successNotification.current.showToast();
        }
    }

    return (
       <>
           <div className="w-52 mx-auto xl:mr-0 xl:ml-6">
               <div className="border-2 border-dashed shadow-sm border-slate-200/60 dark:border-darkmode-400 rounded-md p-5">
                   <div className="h-40 relative image-fit cursor-pointer zoom-in mx-auto">
                       <img
                           className="rounded-md"
                           alt="Midone Tailwind HTML Admin Template"
                           src={`${photo}`}
                       />
                   </div>
                   <div className="mx-auto cursor-pointer relative mt-5">
                       <button type="button" className="btn btn-primary w-full">
                           {loading && (
                               <LoadingIcon icon="oval" color="white" className="h-3 mb-1 mt-1" />)}
                           {!loading && "Ubah Foto"}
                       </button>
                       <input
                           type="file"
                           className="w-full h-full top-0 left-0 absolute opacity-0"
                           onChange={handleFileUpload}
                       />
                   </div>
               </div>
           </div>

           <Notification getRef={(el)=> {successNotification.current = el; }} className="flex">
               <Lucide icon="CheckCircle" className="text-success" />
               <div className="ml-4 mr-4">
                   <div className="font-medium">Sukses Mengubah foto</div>
                   <div className="text-slate-500 mt-1">
                       {message}
                   </div>
               </div>
           </Notification>
       </>
    )
}
