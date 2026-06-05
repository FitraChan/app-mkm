import React, {useRef, useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, Notification} from "@/base-components";
import {deletePengumumanApi, getPengumuman} from "@/utils/api";

export default function DeletePengumuman({ deletePengumuman, setDeletePengumuman, id, judul, onAfterUpdateDelete }) {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const notificationWithActions = useRef();

    const onSubmitEventHandler = async (event) => {
        event.preventDefault();
        setLoading(true);

        try {
            const {message} = await deletePengumumanApi(id);

            setMessage(message);
            setLoading(false);

        } catch (error) {
            setMessage(error);
        } finally {
            setLoading(false);
            notificationWithActions.current.showToast();

            getPengumuman().then(({ data}) => {
                onAfterUpdateDelete(data);
            })

            setDeletePengumuman(false);
        }
    }

    return (
        <>
            <Modal show={deletePengumuman} onHidden={() => setDeletePengumuman(false)}>
                <ModalBody className="p-0">
                    <div className="p-5 text-center">
                        <Lucide icon="XCircle" className="w-16 h-16 text-danger mx-auto mt-3" />
                        <div className="text-3xl mt-5">Hapus pengumuman {judul}</div>

                    </div>
                    <div className="px-5 pb-8 text-center">
                        <button type="button"
                                onClick={() => setDeletePengumuman(false)}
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