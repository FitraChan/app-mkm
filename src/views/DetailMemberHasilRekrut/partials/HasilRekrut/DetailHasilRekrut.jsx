import React from "react";
import {Modal, ModalBody, ModalHeader} from "@/base-components";
import {rupiah} from "@/utils/currency";

export default function DetailHasilRekrut({ detailModal, setDetailModal, namaLengkap, noHp, email, jurusan, daftarReg, gelombangReg}) {
console.log('daftar dan gelombag',  daftarReg, gelombangReg);

    return (
        <Modal size="modal-xl" show={detailModal} onHidden={() => setDetailModal(false)}>
            <ModalHeader>
                <h2 className="font-medium text-base text-center">
                    Detail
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
                                {email}
                            </div>
                            <div className="mt-1">{noHp}</div>
                            <div className="mt-1">{jurusan}</div>
                        </div>
                    </div>
                    <div className="px-5 sm:px-20 pb-10 sm:pb-20 flex flex-col-reverse sm:flex-row">


                        <div className="text-center sm:text-left mt-10 sm:mt-15">
                            <div className="text-base text-slate-500">Bonus Gelombang</div>
                            <div className="text-xl text-primary font-medium mt-2">{gelombangReg ?  rupiah(gelombangReg === 0 ? 0: gelombangReg.bonus_registrasi) : ""}</div>
                        </div>
                        <div className="text-center sm:text-right sm:ml-auto mt-10 sm:mt-15">
                            <div className="text-base text-slate-500">Bonus Daftar</div>
                            <div className="text-xl text-primary font-medium mt-2">
                                {daftarReg ?  rupiah(daftarReg === 0 ? 0: daftarReg.bonus_daftar) : ""}
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="btn bg-primary text-white py-3 px-4 block mx-auto mt-8"
                        onClick={() => setDetailModal(false)}
                    >
                        Tutup
                    </button>
                </div>
            </ModalBody>
        </Modal>
    )
}
