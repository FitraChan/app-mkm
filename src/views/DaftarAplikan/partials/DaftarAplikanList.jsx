import React from "react";
import DaftarAplikanItemList from "@/views/DaftarAplikan/partials/DaftarAplikanItemList";

export default function DaftarAplikanList({ daftarAplikan,nomer }) {
    daftarAplikan.sort((data) =>{data.str_kd_gelombang})
    return(
        <div className="overflow-x-auto">
            <table className="table table-striped">
                <thead>
                <tr>
                    <th className="whitespace-nowrap">Nomer</th>
                    <th className="whitespace-nowrap">Nama Lengkap</th>

                    <th className="whitespace-nowrap">Alamat</th>

                    <th className="whitespace-nowrap">Gelombang</th>
                    <th className="whitespace-nowrap">No Telp</th>
                    <th className="whitespace-nowrap">Email</th>

                </tr>
                </thead>



                <tbody>
                {
                    daftarAplikan.length > 0 ? (
                        daftarAplikan.map((data, index) => (

                          data.aplikan === null ?
                          <DaftarAplikanItemList
                              nomer={nomer++}
                              namaLengkap={data.str_nm_aplikan}
                              alamat={data.str_dps_almt1}
                              gelombang={data.str_thn_ajaran}
                              noHp={data.str_no_hp}
                              email={data.str_imel}
                          />

                          :
                          <DaftarAplikanItemList
                              nomer={nomer++}
                              namaLengkap={data.str_nm_aplikan}
                              alamat={data.str_dps_almt1}
                              gelombang={data.str_thn_ajaran}
                              noHp={data.str_no_hp}
                              email={data.str_imel}
                          />




                        ))

                    ):  <p>calon Aplikan kosong</p>
                }
                </tbody>
            </table>
        </div>
    )
}
