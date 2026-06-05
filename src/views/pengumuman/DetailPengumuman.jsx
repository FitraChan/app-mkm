import React from "react";
import {Lucide, Modal, ModalBody, ModalHeader} from "@/base-components";
import PostedAt from "@/utils/PostedAt";
import {showFormattedDate} from "@/utils/FormatTanggal";

export default function DetailPengumuman({ detail, setDetail, judul, isiJudul, gambar, createdAt}) {
    return (
        <Modal size="modal-xl" show={detail} onHidden={() => setDetail(false)}>
            <ModalHeader>
                <h2 className="font-medium text-base text-center">
                   Detail pengumuman
                </h2>
            </ModalHeader>
            <ModalBody className="p-10 text-center">
                <div className="intro-y border-b border-t lg:border-b-0 lg:border-t-0 flex-1 lg:border-l lg:border-r border-slate-200/60 dark:border-darkmode-400">
                    <div className="text-slate-600 dark:text-slate-500 text-center">

                        <div className="h-40 2xl:h-56 image-fit rounded-md overflow-hidden before:block before:absolute before:w-full before:h-full before:top-0 before:left-0 before:z-10 before:bg-gradient-to-t before:from-black before:to-black/10">
                            <img
                                alt="Midone - HTML Admin Template"
                                className="rounded-md"
                                src={gambar}
                            />
                        </div>
                    </div>

                    <div className="text-xl font-medium text-center mt-10">{judul}</div>
                    <div className="text-slate-500 px-10 text-center mx-auto mt-2">
                        {isiJudul}
                    </div>
                    <div className="text-slate-500 px-10 text-center mx-auto mt-2">{showFormattedDate(createdAt)}</div>
                    <button
                        type="button"
                        className="btn bg-primary text-white py-3 px-4 block mx-auto mt-8"
                        onClick={() => setDetail(false)}
                    >
                        Tutup
                    </button>
                </div>
            </ModalBody>
        </Modal>
    )
}