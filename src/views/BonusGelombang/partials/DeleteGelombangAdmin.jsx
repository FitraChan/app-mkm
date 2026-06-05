import React, {useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, Notification} from "@/base-components";

export default function DeleteGelombangAdmin({ onAfterUpdateDelete, deleteModal, setDeleteModal, namGelombang }) {
    const [loading, setLoading] = useState(false);

  //  console.log(deleteModal)

    return (
        <>
            <Modal show={deleteModal} onHidden={() => setDeleteModal(false)}>
                <ModalBody className="p-0">
                    <div className="p-5 text-center">
                        <Lucide icon="XCircle" className="w-16 h-16 text-danger mx-auto mt-3" />
                        <div className="text-3xl mt-5">Are you sure?{"test"}</div>
                        <div className="text-slate-500 mt-2">
                            Do you really want to delete these records? <br />
                            This process cannot be undone.
                        </div>
                    </div>
                    <div className="px-5 pb-8 text-center">
                        <button type="button"
                                onClick={() => setDeleteModal(false)}
                                className="btn btn-outline-secondary w-24 mr-1"
                        >
                            Cancel
                        </button>
                        <button type="button" className="btn btn-danger w-20"
                        >
                            {loading && (
                                <LoadingIcon icon="oval" color="white" className="h-3 mb-1 mt-1" />)}
                            {!loading && "Update"}
                        </button>
                    </div>
                </ModalBody>
            </Modal>

          
        </>
    )
}
