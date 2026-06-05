import React, {useEffect, useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, ModalFooter, ModalHeader, Tippy} from "@/base-components";
//import {getTahunAjaran} from "@/utils/api";
import {getFeePendaftaran} from "@/utils/api";

export default function ModalTambahBonus({ addBonus, setAddBonus, onAfterAddBonus }) {
//console.log('modal');
  const [namaBonus, setNamaKategori] = useState('');
  const [kategori, setKategori] = useState('');
  const [modal, setModal] = useState(false);
    const [loading, setLoading] = useState(false);
  const handleNamaKategori= (event) => {
        setNamaKategori(event.target.value);
    }
//console.log(addKategori);

    const onSubmitEventHandler = async (event) => {
      event.preventDefault();
    //  setLoading(true);

      try {
         const response = await postKategori({
             "nama_kategori": namaKategori,
         });
         const { data } = await getKategori('','id','asc',10);
         onAfterAddKategori(data);
          setLoading(false);
        // setMessage(response);
      }catch (error) {
          alert(error);
      }finally {
          //setLoading(false)
          //successNotification.current.showToast();
          setLoading(false)
          setAddKategori(false);
      }

  }

    return (
        <>
            <Modal isOpen={addKategori} onHidden={() => setAddKategori(false)} >
                <ModalHeader>
                        Add Kategori
                </ModalHeader>
                <ModalBody className="grid grid-cols-12 gap-4 gap-y-3">

                <div className="col-span-12 sm:col-span-12">
                      <label htmlFor="modal-form-1" className="form-label">
                          Kategori
                      </label>
                      <input id="modal-form-1"
                             type="text"
                             className="form-control"
                             placeholder="masukan nama kategori..."
                             onChange={handleNamaKategori}
                      />
                  </div>

                </ModalBody>
                <ModalFooter>
                    <button type="button"
                            className="btn btn-outline-secondary w-20 mr-1"
                          onClick={() => setAddKategori(false)}
                    >
                        Cancel
                    </button>
                    <button type="button" className="btn btn-primary w-20" onClick={onSubmitEventHandler}>
                    {loading && (
                        <Spinner> Loading... </Spinner>)}
                    {!loading && "ADD"}
                    </button>
                </ModalFooter>
            </Modal>
        </>
    )
}
