import React from "react";
import DaftarMemberItemDetailList from "@/views/DaftarMemberDetail/partials/DaftarMemberItemDetailList";

export default function DaftarMemberDetailList({ daftarMember }) {
    return(
        <div className="overflow-x-auto">
            <table className="table table-striped">
                <thead>
                <tr>
                    <th className="whitespace-nowrap">Nomer</th>
                    <th className="whitespace-nowrap">Nama lengkap</th>
                    <th className="whitespace-nowrap">Email</th>
                    <th className="whitespace-nowrap">No Hp</th>
                    <th className="whitespace-nowrap">Bonus daftar</th>
                    <th className="whitespace-nowrap">Bonus Gelombang</th>
                </tr>
                </thead>
                <tbody>
                {
                    daftarMember.length > 0 ? (
                        daftarMember.map((data, index) => (
                            <DaftarMemberItemDetailList
                                nomer={index}
                                id={data.id}
                                namaLengkap={data.str_nm_aplikan}
                                email={data.str_email}
                                alamat = {data.str_alamat_asal}
                                noHp={data.str_no_hp}
                                daftarReg={data.aplikan.bol_cama === 0 ? "": data.aplikan.bonus_daftar_reg}
                                gelombangReg={data.aplikan.bol_cama === 0 ? "": data.aplikan.bonus_gelombang_reg}
                            />
                        ))
                    ): <p>calon Member kosong</p>
                }
                </tbody>
            </table>
        </div>
    )
}
