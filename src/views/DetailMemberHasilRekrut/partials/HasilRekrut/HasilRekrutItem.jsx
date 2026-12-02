import React, {useState} from "react";
import {Lucide, Tippy} from "@/base-components";
import DetailHasilRekrut from "@/views/DetailMemberHasilRekrut/partials/HasilRekrut/DetailHasilRekrut";
import logoStikom from "@/assets/images/logostikom.png"

export default function HasilRekrutItem({no, index, namaLengkap,status,email, noHp, foto, daftarReg, gelombangReg, jurusan, program,str_kd_cm }) {
    const [detailModal, setDetailModal] = useState(false);

    console.log('namaLengkap',namaLengkap,'str_kd_cm',str_kd_cm,'status',status);
    

    const state = () => {
        let state;
// sarjana
       if(program == 1 || program == 0){
            if(status == null || status == 0){
                state = 'Aplikan';
            }else if (status.mahasiswa == null && (program == 1 || program == 0)) {
                state = 'Cama';
            }else{
                state = 'Mahasiswa';
            }

            return state;
        }else{ // pasca sarjana
            if(str_kd_cm == null){
                state = 'Aplikan';
            }else if (status == 0 && str_kd_cm != "") {
                state = 'Cama';
            }else{
                state = 'Mahasiswa';
            }

            return state;

        }   

        
    }

    return (
      <>
          <tr key={index}>
            <td>{no + 1}</td>
              <td className="!py-4">
                  <div className="flex items-center">
                      <div className="w-10 h-10 image-fit zoom-in">
                          <Tippy
                              tag="img"
                              alt="Midone - HTML Admin Template"
                              className="rounded-lg border-2 border-white shadow-md tooltip"
                              src={logoStikom}
                              content={`Uploaded at ${namaLengkap}`}
                          />
                      </div>
                      <a
                          href=""
                          className="font-medium whitespace-nowrap ml-4"
                      >
                          {namaLengkap}
                      </a>
                  </div>
              </td>
              <td className="text-left">
                  {state()}
              </td>
              <td className="text-right">
                  {email}
              </td>
              <td className="text-right">
                  {noHp}
              </td>
              <td>
                  <div className="flex justify-center items-center">
                      <button className="btn btn-primary py-1 px-2 mr-2"
                              onClick={() => setDetailModal(true)}
                      >
                          Detail<Lucide icon="ChevronUp" className="w-4 h-4 ml-0.5" />
                      </button>
                      <button className="btn btn-warning py-1 px-2 mr-2"
                              onClick={() => setDetailModal(true)}
                      >
                          Disable<Lucide icon="ChevronUp" className="w-4 h-4 ml-0.5" />
                      </button>
                  </div>
              </td>
          </tr>

          <DetailHasilRekrut
              detailModal={detailModal}
              setDetailModal={setDetailModal}
              namaLengkap={namaLengkap}
              noHp={noHp}
              email={email}
              jurusan={jurusan}
              daftarReg={daftarReg}
              gelombangReg={gelombangReg}
          />
      </>
    )
}
