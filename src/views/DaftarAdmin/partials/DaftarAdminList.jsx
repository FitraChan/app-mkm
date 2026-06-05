import React from "react";
import DaftarAdminItemList from "@/views/DaftarAdmin/partials/DaftarAdminItemList";

export default function DaftarMahasisist({ daftarAdmin, onAfterUpdateAdmin,  setAlert, setMessage, setStatus, nomer }) {
    const dataAdmin = daftarAdmin.filter((data) => data.id !== '1');


   // console.log('dataAdmin', dataAdmin);
    return(
        <div className="overflow-x-auto">

            <table className="table table-striped">
                <thead>
                <tr>
                    <th className="whitespace-nowrap">Nomer</th>
                    <th className="whitespace-nowrap">Nama lengkap</th>
                    <th className="whitespace-nowrap">Email</th>
                    <th className="whitespace-nowrap">No Hp</th>
                    <th className="whitespace-nowrap">Aksi</th>
                </tr>
                </thead>
                <tbody>
                {
                    dataAdmin.length > 0 ? (
                        dataAdmin.map((data, index) => (
                            <DaftarAdminItemList
                                nomer={nomer++}
                                id={data.id}
                                namaLengkap={data.name}
                                foto={data.foto}
                                email={data.email}
                                alamat = {data.alamat_lengkap}
                                noHp={data.no_hp}
                                onAfterUpdateAdmin={onAfterUpdateAdmin}
                                setAlert={setAlert}
                                setMessage={setMessage}
                                setStatus={setStatus}
                            />
                        ))
                    ): <p>calon Admin kosong</p>
                }
                </tbody>
            </table>
        </div>
    )
}
