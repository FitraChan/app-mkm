import React, {useEffect, useState,useRef} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, ModalFooter, ModalHeader, Tippy,Notification} from "@/base-components";
//import {getTahunAjaran} from "@/utils/api";
import {getFeePendaftaran,getGelombangAdmin,updateBonusDaftar} from "@/utils/api";

export default function ModalUpdateBonus({updateBonusModal,setUpdateBonusModal, id, kdGel,namaGel,idItem,bonusDaftar,bonusRegistrasi,onAfterUpdate,groupGelombang}) {
//console.log('modal');
//console.log(updateBonusModal);
const [bonus, setBonus] = useState([]);
const [kodeGelombang, setKodeGelombang] = useState('');
  const [namaGelombang, setNamaGelombang] = useState('');

  const [bonusDaftarInput, setBonusDaftarInput] = useState('');
  const successNotification = useRef();

  const [bonusRegistrasiInput, setBonusRegistrasiInput] = useState('');

  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');


  var nama;

  if(idItem == 1){
    nama = 'Reguler';
  }else if (idItem == 2) {
      nama = 'Dual Degree Nasional';
  }else if (idItem == 3) {
    nama = 'Dual Degree HELP';
  }else if (idItem == 4) {
    nama = 'Dual Degree DNUI';
  }else{
    nama = 'Pasca Sarjana';

  }





   useEffect(() => {
       getGelombangAdmin().then(({ data }) => {
           setBonus(data);
       })
   }, []);




    useEffect(() => {
        async function setInput() {
                setKodeGelombang(kdGel);
                setNamaGelombang(namaGel);
                setBonusDaftarInput(bonusDaftar);
                setBonusRegistrasiInput(bonusRegistrasi);
        }

        setInput()
    }, [kdGel,bonusDaftar,bonusRegistrasi])




     const handleNamaGelombang= (event) => {


           setNamaGelombang(event.target.value);
        }


    const handleKodeGelombang= (event) => {

          setKodeGelombang(event.target.value);
       }

       const handleBonusDaftarInput= (event) => {

        //  console.log(event.target.value);
             setBonusDaftarInput(event.target.value);
          }

          const handleBonusRegistrasiInput = (event) => {
                setBonusRegistrasiInput(event.target.value);
             }



    const onSubmitEventHandler = async (event) => {
      event.preventDefault();
      setLoading(true);

      try {
         const response = await updateBonusDaftar({
             "str_kd_gel": kodeGelombang,
             "bonus_daftar": bonusDaftarInput,
             "bonus_registrasi": bonusRegistrasiInput,
             "str_kd_group_gel": groupGelombang,
             "id_item": idItem,
         }, parseInt(id));
         const { data } = await getFeePendaftaran(10);
            onAfterUpdate(data);
            setMessage(response);
            setLoading(false);
      }catch (error) {
          alert(error);
      }finally {
          setLoading(false)
          successNotification.current.showToast();
          setUpdateBonusModal(false);
      }

  }

// console.log(updateBonusModal);

    return (
        <>
           <Modal show={updateBonusModal} onHidden={() => setUpdateBonusModal(false)}>
                <ModalHeader>

                        Update Bonus

                </ModalHeader>
                <ModalBody className="grid grid-cols-12 gap-4 gap-y-3">
                <div className="col-span-12 sm:col-span-12">
                        <label htmlFor="modal-form-1" className="form-label">
                          Nama  Gelombang
                        </label>
                        <select id="modal-form-6" className="form-control" value={kodeGelombang} onChange={handleKodeGelombang}>
                              {
                                  bonus.map((data, index) =>(
                                      <option className="form-control" key={index} value={data.str_kd_gel}>{data.str_nm_gel}</option>
                                  ))
                              }
                          </select>
                    </div>


                    <div className="col-span-12 sm:col-span-12">
                         <label htmlFor="modal-form-1" className="form-label">
                           Jenis
                         </label>
                         <input id="modal-form-1" type="text" className="form-control" placeholder="masukan jenis..." value={nama}/>
                     </div>

                 <div className="col-span-12 sm:col-span-12">
                      <label htmlFor="modal-form-1" className="form-label">
                        Bonus Daftar
                      </label>
                      <input id="modal-form-1" type="text" className="form-control" placeholder="masukan fee..." value={bonusDaftarInput} onChange={handleBonusDaftarInput} />
                  </div>


                  <div className="col-span-12 sm:col-span-12">
                       <label htmlFor="modal-form-1" className="form-label">
                         Bonus Registrasi
                       </label>
                       <input id="modal-form-1" type="text" className="form-control" placeholder="masukan fee..." value={bonusRegistrasiInput} onChange={handleBonusRegistrasiInput} />
                   </div>


                </ModalBody>


                <ModalFooter>
                    <button type="button"
                            className="btn btn-outline-secondary w-20 mr-1"
                          onClick={() => setUpdateBonusModal(false)}
                    >
                        Cancel
                    </button>
                    <button type="button" className="btn btn-primary w-20" onClick={onSubmitEventHandler}>
                    {loading && (
                             <LoadingIcon icon="oval" color="white" className="h-3 mb-1 mt-1" />)}
                         {!loading && "Ubah"}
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
