import React from "react";
import DaftarMemberItemList from "@/views/HasilRekrut/partials/DaftarMemberItemList";

export default function DaftarMahasisist({ daftarMember, onAfterUpdateAdmin,  setAlert, setMessage, setStatus, nomer,program,idTahunAjaran }) {
    const dataMember = daftarMember.filter((data) => data.id !== '1');

    return(
        <div className="overflow-x-auto">

            <table className="table table-striped">
                <thead>
                <tr>
                    <th className="whitespace-nowrap">Nomer</th>
                    <th className="whitespace-nowrap">Nama lengkap</th>
                    <th className="whitespace-nowrap">Pencari Informasi</th>
                    <th className="whitespace-nowrap">Cama</th>
                    <th className="whitespace-nowrap">Mahasiswa</th>

                </tr>
                </thead>
                <tbody>
                {
                    dataMember.length > 0 ? (
                        dataMember.map((data, index) => (


                            <DaftarMemberItemList
                                nomer={nomer++}
                                id={data.id}
                                namaLengkap={data.name}
                                aplikan={data.jumlah_aplikan}
                                cama={data.jumlah_cama}
                                mahasiswa = {data.jml_mahasiswa}
                                program={program}
                                idTahunAjaran={idTahunAjaran}

                            />
                        ))
                    ): <p>calon Member kosong</p>
                }
                </tbody>
            </table>
        </div>
    )
}
