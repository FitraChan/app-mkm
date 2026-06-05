import React from "react";
import DaftarUlangItem from "@/views/DaftarUlang/partials/DaftarUlangItem";

export default function DaftarUlangList({ daftarUlang, onAfterUpdateDelete }) {
    console.log(daftarUlang);
    return (
        <div className="overflow-x-auto">
            <table className="table table-striped">
                <thead>
                <tr>
                    <th className="whitespace-nowrap">Nomer</th>
                    <th className="whitespace-nowrap">Nama Siswa</th>
                    <th className="whitespace-nowrap">No Daftar</th>
                    <th className="whitespace-nowrap">Jurusan</th>
                    <th className="whitespace-nowrap">Tempat Daftar</th>
                    <th className="whitespace-nowrap">Gelombang</th>
                    <th className="whitespace-nowrap">Status</th>
                    <th className="whitespace-nowrap">Aksi</th>
                </tr>
                </thead>
                <tbody>
                {
                    daftarUlang.length > 0 ? (
                        daftarUlang.map((data, index) => (
                            <DaftarUlangItem
                                id={data.id}
                                nomer={index}
                                noDaftar={data.noDaftar}
                                namaLengkap={data.namaLengkap}
                                foto={data.foto}
                                tmpDaftar={data.tmpDaftar}
                                jurusan={data.idJurusan.nama_jurusan}
                                idGelombang={data.idGelombang.nama_gelombang}
                                status={data.status.keterangan}
                                onAfterUpdateDelete={onAfterUpdateDelete}
                            />
                        ))
                    ): <p className="mt-5 ml-10">daftar ulang kosong</p>
                }
                </tbody>
            </table>
        </div>
    )
}