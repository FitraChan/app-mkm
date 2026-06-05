import React, {useState} from "react";
import {Lucide} from "@/base-components";
import PostedAt from "@/utils/PostedAt";
import DetailPengumuman from "@/views/pengumuman/DetailPengumuman";
import UpdatePengumuman from "@/views/pengumumanadmin/UpdatePengumuman";
import DeletePengumuman from "@/views/pengumumanadmin/DeletePengumuman";

export default function PengumumanGridAdmin({ dataPengumuman, onAfterUpdateDelete }) {
    const [detailModal, setDetailModal] = useState(false);
    const [updateModal, setUpdateModal] = useState(false);
    const [deleteModal, setDeteleteModal] = useState(false);
    const [id, setId] = useState('');
    const [judul, setJudul] = useState('');
    const [isiPengumuman, setIsiPengumuman] = useState('');
    const [aktif, setAktif] = useState('');
    const [gambar, setGambar] = useState('');


    function onDeleteHandle(id, judul ) {
        setId(id);
        setJudul(judul);
        setDeteleteModal(true);
    }

    function onUpdateHandle(id, judul, isiPengumuamn, aktif, gambar) {
        setId(id);
        setJudul(judul);
        setIsiPengumuman(isiPengumuamn);
        setAktif(aktif);
        setGambar(gambar);
        setUpdateModal(true)
    }

    function onDetailHandle(judul, isiPengumuman, gambar, aktif) {
        setJudul(judul);
        setIsiPengumuman(isiPengumuman);
        setGambar(gambar);
        setAktif(aktif);
        setDetailModal(true);
    }


    return (
       <>
           <div className="grid grid-cols-12 gap-6 mt-5">
               { dataPengumuman.length !== 0 ? (
                   dataPengumuman.map((data, index) => (
                       <div
                           key={index}
                           className="intro-y col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
                       >
                           <div className="box">
                               <div className="p-5">
                                   <div className="h-40 2xl:h-56 image-fit rounded-md overflow-hidden before:block before:absolute before:w-full before:h-full before:top-0 before:left-0 before:z-10 before:bg-gradient-to-t before:from-black before:to-black/10">
                                       <img
                                           alt="Midone - HTML Admin Template"
                                           className="rounded-md"
                                           src={data.gambar}
                                       />
                                       <div className="absolute bottom-0 text-white px-5 pb-6 z-10">
                                           <a href="" className="block font-medium text-base">
                                               {data.judul}
                                           </a>
                                           <span className="text-white/90 text-xs mt-3">
                      {PostedAt(data.created_at)}
                    </span>
                                       </div>
                                   </div>
                                   <div className="text-slate-600 dark:text-slate-500 mt-5">
                                       <div className="flex items-center mt-2">
                                           <Lucide icon="Layers" className="w-4 h-4 mr-2" /> Tampil : {data.bol_tampil == 0 ? "tidak aktif" : "aktif"}
                                       </div>
                                   </div>
                               </div>
                               <div className="flex justify-center lg:justify-end items-center p-5 border-t border-slate-200/60 dark:border-darkmode-400">
                                   <button className="flex items-center text-primary mr-auto" onClick={
                                       () => onDetailHandle(data.judul, data.isi_pengumuman, data.gambar, data.bol_tampil)}>
                                       <Lucide icon="Eye" className="w-4 h-4 mr-1" /> Detail
                                   </button>
                                   <button className="flex items-center mr-3" onClick={
                                       () => onUpdateHandle(data.id, data.judul, data.isi_pengumuman, data.bol_tampil, data.gambar ) }>
                                       <Lucide icon="CheckSquare" className="w-4 h-4 mr-1" /> Edit
                                   </button>
                                   <button className="flex items-center text-danger" onClick={
                                       () => onDeleteHandle(data.id, data.judul)
                                   }>
                                       <Lucide icon="Trash2" className="w- h-4 mr-1" /> Hapus
                                   </button>
                               </div>
                           </div>
                       </div>
                   ))
               ): <p>data kosong</p>}
           </div>
           <DetailPengumuman
               detail={detailModal}
               setDetail={setDetailModal}
               judul={judul}
               isiJudul={isiPengumuman}
               gambar={gambar}
               />

           <UpdatePengumuman
               updatePengumumanModal={updateModal}
               setUpdatePengumumanModal={setUpdateModal}
               id={id}
               dataJudul={judul}
               dataIsiJudul={isiPengumuman}
               gambar={gambar}
               dataAktif={aktif}
               onAfterUpdate={onAfterUpdateDelete}
               />

           <DeletePengumuman
               deletePengumuman={deleteModal}
               setDeletePengumuman={setDeteleteModal}
               id={id}
               judul={judul}
               onAfterUpdateDelete={onAfterUpdateDelete}
               />
       </>
    )

}