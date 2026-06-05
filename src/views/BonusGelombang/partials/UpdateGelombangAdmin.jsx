import React, {useEffect, useState,useRef} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, ModalFooter, ModalHeader, Notification} from "@/base-components";
import {getFeeGelombang, getGelombangAdmin, updateBonusGelombang} from "@/utils/api";

export default function UpdateGelombangAdmin({ id, updateModal, setUpdateModal, idGel, namaGelombang, reguler, inter, onAfterUpdate }) {
    const [loading, setLoading] = useState(false);
    const [gelombang, setGelombang] = useState([]);
    const [idGelombang, setIdGelombang] = useState('');
    const [strKodeGelombang, setStrKodeGelombang] = useState(namaGelombang);
    const [feeRegular, setFeeRegular] = useState(reguler);
    const successNotification = useRef();

    const [feeInter, setFeeInter] = useState(inter);
    const [message, setMessage] = useState('');


    useEffect(() => {
        getGelombangAdmin().then(({ data }) => {
            setGelombang(data);
          //  console.log(data)
        })
    }, []);

    useEffect(() => {
        async function setInput() {
            setIdGelombang(idGel)
            setStrKodeGelombang(namaGelombang);
            setFeeRegular(reguler);
            setFeeInter(inter);
        }

        setInput();
    }, [idGel,reguler,inter]);

    const handleIdGelombang = event => {
        setIdGelombang(event.target.value);
    }

    const handleStrKodeGelombang = event => {
        setStrKodeGelombang(event.target.value)
    }

    const handleFeeRegular = event => {
        setFeeRegular(event.target.value);
    }

    const handleFeeInter = event => {
        setFeeInter(event.target.value);
    }



    const onSubmitEventHandler = async event => {
        event.preventDefault();
        setLoading(true);

        try {
            const response = await updateBonusGelombang({
                "str_kd_gel": idGelombang,
                "fee_reguler": feeRegular,
                "fee_inter": feeInter
            }, parseInt(id));

            const { data } = await getFeeGelombang();


                onAfterUpdate(data);
               setGelombang(data);
              setLoading(false);

        }catch (error) {
            console.log(error);
        }finally {
            setLoading(false);
              successNotification.current.showToast();
            setUpdateModal(false);
        }


    }




      //  console.log(idGelombang);

    return (
        <>
            <Modal show={updateModal} onHidden={() => setUpdateModal(false)}>
                <ModalHeader>
                    <h2 className="font-medium text-base mr-auto">
                        Update Gelombang {namaGelombang} {""}
                    </h2>
                </ModalHeader>
                <ModalBody className="grid grid-cols-12 gap-4 gap-y-3">
                    <div className="col-span-12 sm:col-span-12">
                        <label htmlFor="modal-form-1" className="form-label">
                            Gelombang
                        </label>
                        <select id="modal-form-6" className="form-select mt-2" value={idGelombang} onChange={handleIdGelombang}>
                            {
                                gelombang.map((data, index) =>(
                                    <option className="form-control" key={index} value={data.str_kd_gel}>{data.str_nm_gel}</option>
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
                               value={feeRegular}
                               onChange={handleFeeRegular}
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-12">
                        <label htmlFor="modal-form-1" className="form-label">
                            fee intern
                        </label>
                        <input id="modal-form-1"
                               type="number"
                               className="form-control"
                               value={feeInter}
                               onChange={handleFeeInter}

                        />
                    </div>
                </ModalBody>
                <ModalFooter>
                    <button type="button"
                            className="btn btn-outline-secondary w-20 mr-1"
                            onClick={() => setUpdateModal(false)}

                    >
                        Batal
                    </button>
                    <button type="button" className="btn btn-primary w-20" onClick={onSubmitEventHandler}>
                        {loading && (
                            <LoadingIcon icon="oval" color="white" className="h-3 mb-1 mt-1" />)}
                        {!loading && "Update"}
                    </button>
                </ModalFooter>
            </Modal>

            <Notification getRef={(el)=> {successNotification.current = el; }} className="flex">
                <Lucide icon="CheckCircle" className="text-warning" />
                <div className="ml-4 mr-4">
                    <div className="font-medium">Sukses Mengubah data</div>
                    <div className="text-slate-500 mt-1">

                    </div>
                </div>
            </Notification>
        </>
    )
}
