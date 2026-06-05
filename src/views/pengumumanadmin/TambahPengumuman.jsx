import React, {useRef, useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, ModalFooter, ModalHeader, Notification} from "@/base-components";
import {getPengumuman, postPengumuman} from "@/utils/api";

export default function TambahPengumuman({ addPengumuman, setAddPengumuman, onAfterUpdateDelete }) {
    const [loading, setLoading] = useState(false);
    const successNotification = useRef();
    const [message, setMessage] = useState('');
    const [aktif, setAktif] = useState(false);
    const [judul, setJudul] = useState('');
    const [file, setFile] = useState(null);
    const [isiPengumuman, setIsiPengumuman] = useState('');
    const handleChange = (setState) => (event) => {
        setState(event.target.value);
    }

    function fileChange(event) {
        setFile(event.target.files[0]);
    }

    const onSubmitEventHandler = async (event) => {
        event.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append('judul', judul);
        formData.append('isi_pengumuman',isiPengumuman);
        formData.append('bol_tampil', aktif);
        formData.append('gambar', file);

        try {
            const { message } = await postPengumuman(formData);
            setMessage(message);
            setLoading(false);
        }catch (error) {
            setMessage(error);
        }finally {
             setLoading(false);
             successNotification.current.showToast();

             getPengumuman().then(({ data } ) => {
                 onAfterUpdateDelete(data);
             })
             setAddPengumuman(false);
        }
    }

    return (
        <>
            <>
                <Modal size="modal-xl" show={addPengumuman} onHidden={() => setAddPengumuman(false)}>
                    <ModalHeader>
                        <h2 className="font-medium text-base mr-auto">
                            Tambah Pengumuman
                        </h2>
                    </ModalHeader>
                    <ModalBody className="grid grid-cols-12 gap-4 gap-y-3">
                        <div className="col-span-12 sm:col-span-12">
                            <label htmlFor="modal-form-1" className="form-label">
                                Judul
                            </label>
                            <input id="modal-form-1"
                                   type="text"
                                   className="form-control"
                                   placeholder="masukan judul..."
                                   onChange={handleChange(setJudul)}
                            />
                        </div>
                        <div className="col-span-12 sm:col-span-12">
                            <label htmlFor="modal-form-1" className="form-label">
                                Isi Pengumuman
                            </label>
                            <textarea id="modal-form-1"
                                      className="form-control"
                                      placeholder="masukan judul..."
                                      onChange={handleChange(setIsiPengumuman)}
                            />
                        </div>
                        <div className="col-span-12 sm:col-span-12">
                            <label>Tampil</label>
                            <div className="flex flex-col sm:flex-row mt-2">
                                <div className="form-check mr-2">
                                    <input id="radio-switch-4" className="form-check-input"
                                           type="radio"
                                           name="horizontal_radio_button"
                                           value="1"
                                           onChange={handleChange(setAktif)}
                                           checked={aktif === '1'}
                                    />
                                    <label className="form-check-label" htmlFor="radio-switch-4">Aktif</label>
                                </div>
                                <div className="form-check mr-2 mt-2 sm:mt-0">
                                    <input id="radio-switch-5"
                                           className="form-check-input"
                                           type="radio" name="horizontal_radio_button"
                                           value="0"
                                           onChange={handleChange(setAktif)}
                                           checked={aktif === '0'}
                                    />
                                    <label className="form-check-label" htmlFor="radio-switch-5">Tidak Tampil</label>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-12 sm:col-span-12">
                            <label htmlFor="modal-form-1" className="form-label">
                                foto
                            </label>
                            <input id="modal-form-1"
                                   type="file"
                                   className="form-control"
                                   onChange={fileChange}
                            />
                        </div>
                    </ModalBody>
                    <ModalFooter>
                        <button type="button"
                                className="btn btn-outline-secondary w-20 mr-1"
                                onClick={() => setAddPengumuman(false)}
                        >
                            Batal
                        </button>
                        <button type="button" className="btn btn-primary w-20"
                                onClick={onSubmitEventHandler}
                        >
                            {loading && (
                                <LoadingIcon icon="oval" color="white" className="h-3 mb-1 mt-1" />)}
                            {!loading && "Tambah"}
                        </button>
                    </ModalFooter>
                </Modal>

                <Notification getRef={(el)=> {successNotification.current = el; }} className="flex">
                    <Lucide icon="CheckCircle" className="text-success" />
                    <div className="ml-4 mr-4">
                        <div className="font-medium">Sukses Menambah data</div>
                        <div className="text-slate-500 mt-1">
                            {message}
                        </div>
                    </div>
                </Notification>
            </>
        </>
    )
}