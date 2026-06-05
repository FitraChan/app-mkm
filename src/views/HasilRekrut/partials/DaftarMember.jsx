import React from "react";
import DaftarMemberItemList from "@/views/HasilRekrut/partials/DaftarMemberItemList";

export default function DaftarMemberList({ daftarMember }) {
//console.log(daftarMember)
    return(
        <div className="overflow-x-auto">
            <table className="table table-striped">
                <thead>
                <tr>
                    <th className="whitespace-nowrap">Nomer</th>
                    <th className="whitespace-nowrap">nama lengkap</th>
                    <th className="whitespace-nowrap">Total</th>
                    <th className="whitespace-nowrap">Status</th>
                    <th className="whitespace-nowrap">Detail</th>
                </tr>
                </thead>
                <tbody>
                {
                    daftarMember.length > 0 ? (
                        daftarMember.map((data, index) => (
                            <DaftarMemberItemList
                                nomer={index}
                                id={data.id}
                                namaLengkap={data.str_nama}
                                email={data.str_email}
                                informasi = {data.informasi}
                                noHp={data.no_hp}
                                status={data.aplikan.bol_cama}
                                total={data.total}
                                tglDaftar={data.tgl_daftar}
                            />
                        ))
                    ): <p>calon member kosong</p>
                }
                </tbody>
            </table>
        </div>
    )
}
