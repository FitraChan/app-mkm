import React, {useEffect, useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, ModalFooter, ModalHeader, Notification} from "@/base-components";
import {getGelombangAdmin} from "@/utils/api";

export default function TambahGelombangAdmin({ onAfterAdd, addModal, setAddModal }) {
    const [gelombang, setGelombang] = useState([]);

    useEffect(() => {
        getGelombangAdmin().then(({ data }) => {
            setGelombang(data);
        })
    },[])

    return (
        <>
            <Modal show={addModal} onHidden={() => setAddModal(false)}>
                <ModalHeader>
                    <h2 className="font-medium text-base mr-auto">
                        Add Gelombang
                    </h2>
                </ModalHeader>
                <ModalBody className="grid grid-cols-12 gap-4 gap-y-3">
                    <div className="col-span-12 sm:col-span-12">
                        <label htmlFor="modal-form-1" className="form-label">
                            Gelombang
                        </label>
                        <select id="modal-form-6" className="form-select mt-2" >
                            {
                                gelombang.map((data, index) =>(
                                    <option className="form-control" key={index} >{data.str_nm_gel}</option>
                                ))
                            }
                        </select>
                    </div>

                    <div className="col-span-12 sm:col-span-12">
                        <label htmlFor="modal-form-1" className="form-label">
                            fee reguler
                        </label>
                        <input id="modal-form-1"
                               type="number"
                               className="form-control"
                               placeholder="Fee Intern....."

                        />
                    </div>

                    <div className="col-span-12 sm:col-span-12">
                        <label htmlFor="modal-form-1" className="form-label">
                            fee intern
                        </label>
                        <input id="modal-form-1"
                               type="number"
                               className="form-control"
                               placeholder="Fee Intern....."

                        />
                    </div>
                </ModalBody>
                <ModalFooter>
                    <button type="button"
                            className="btn btn-outline-secondary w-20 mr-1"
                            onClick={() => setAddModal(false)}

                    >
                        Batal
                    </button>
                    <button type="button" className="btn btn-primary w-20"

                    >Simpan
                    </button>
                </ModalFooter>
            </Modal>

            <Notification  className="flex">
                <Lucide icon="CheckCircle" className="text-success" />
                <div className="ml-4 mr-4">
                    <div className="font-medium">Sukses Menambah data</div>
                    <div className="text-slate-500 mt-1">
                        {"test"}
                    </div>
                </div>
            </Notification>
        </>
    )
}
