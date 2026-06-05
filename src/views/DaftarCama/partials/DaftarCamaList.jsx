import React from "react";
import DaftarCamaItemList from "@/views/DaftarCama/partials/DaftarCamaItemList";

export default function DaftarCamaList({ daftarCama,nomer }) {
    daftarCama.sort((data) =>{data.str_kd_gelombang})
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
                    <th className="whitespace-nowrap">Aksi</th>
                </tr>
                </thead>



                <tbody>
                {
                    daftarCama.length > 0 ? (
                        daftarCama.map((data, index) => (

                          data.aplikan === null ?
                          <DaftarCamaItemList
                              nomer={nomer++}

                              namaLengkap={data.str_nm_cm}
                              alamat={data.str_alamat_dps}
                              gelombang={data.str_thn_ajaran}
                              noHp={data.str_hp}
                              email={data.str_imel}
                          />

                          :
                          <DaftarCamaItemList
                              nomer={nomer++}
                              namaLengkap={data.str_nm_cm}
                              alamat={data.str_alamat_dps}
                              gelombang={data.str_thn_ajaran}
                              noHp={data.str_hp}
                              email={data.str_imel}
                          />




                        ))

                    ):  <p>calon Cama kosong</p>
                }
                </tbody>
            </table>
        </div>
    )
}
