import React from "react";
import DaftarGelombangItemList from "@/views/BonusGelombang/partials/DaftaGelombangItemList";

export default function DaftarGelombangListAdmin({ nomer, daftarMember, onAfterUpdateDelete, namaGelombang, tahunAjaran }) {
    return(
        <div className="overflow-x-auto">
            <table className="table table-striped">
                <thead>
                <tr>
                    <th className="whitespace-nowrap">Nomer</th>
                    <th className="whitespace-nowrap">Nama Gelombang</th>
                    <th className="whitespace-nowrap">Tahun Ajaran</th>
                    <th className="whitespace-nowrap">Bonus Daftar</th>
                    <th className="whitespace-nowrap">Bonus Registrasi</th>
                    <th className="whitespace-nowrap">Aksi</th>
                </tr>
                </thead>
                <tbody>
                {
                    daftarMember.length > 0 ? (
                        daftarMember.map((data, index) => (
                            <DaftarGelombangItemList
                                id={data.id}
                                nomer={nomer++}
                                namaGelombang={namaGelombang}
                                thnAjaran={tahunAjaran}
                                str_kd_gel={data.str_kd_gel}
                                bonusDaftar={data.bonus_daftar}
                                bonusRegistrasi={data.bonus_registrasi}
                                onAfterUpdateDelete={onAfterUpdateDelete}
                                idItem ={data.id_item}
                            />
                        ))
                    ): <p>calon member kosong</p>
                }
                </tbody>
            </table>
        </div>
    )
}
