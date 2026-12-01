import React from "react";
import DaftarMahasiswaItemList from "@/views/DaftarMahasiswa/partials/DaftarMahasiswaItemList";

export default function DaftarMahasiswaList({ daftarMahasiswa = [], nomer = 1, program }) {

    const sortedMahasiswa = [...daftarMahasiswa].sort((a, b) => {
        const gelA = a.aplikan?.gelombang?.str_kd_gelombang ?? "";
        const gelB = b.aplikan?.gelombang?.str_kd_gelombang ?? "";
        return gelA.localeCompare(gelB);
    });

  //  console.log("daftar", sortedMahasiswa);

    return (
        <div className="overflow-x-auto">
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Nomer</th>
                        <th>Nama Lengkap</th>                                              
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>

                    {sortedMahasiswa.length === 0 ? (
                        <tr>
                            <td colSpan="8" className="text-center">
                                calon mahasiswa kosong
                            </td>
                        </tr>
                    ) : (

                        sortedMahasiswa.map((data, index) => {

                            console.log('program',data?.bonus_gelombang_reg?.bonus_registrasi);
                            

                            const aplikan =  program == 2
                                    ? 0
                                    : data?.aplikan;

                            const jurusan =  program == 2
                                    ? data?.prodi?.str_nm_prodi
                                    :  aplikan?.prodi?.str_nm_prodi ?? "0";

                         const status =
                            Number(program) == 2
                                ? data?.str_kd_cm ?? 0
                                : aplikan?.cama ?? 0;
                            const gelombang =  program == 2
                                    ? data.gelombang?.str_nm_gel
                                    : 
                                aplikan?.gelombang?.str_nm_gel ?? 0;

                            const bonusDaftarReg = Number(program) == 2
                                    ? data?.bonus_daftar_reg?.bonus_daftar
                                    :
                                aplikan?.bol_cama === 0
                                    ? 0
                                    : aplikan?.bonus_daftar_reg?.bonus_daftar ?? 0;

                            const bonusGelombangReg = program == 2
                                    ? data?.bonus_gelombang_reg?.bonus_registrasi
                                    :
                                aplikan?.bol_cama === 0
                                    ? 0
                                    : aplikan?.bonus_gelombang_reg?.bonus_registrasi ?? 0;

                            const bonusDaftarInter = program == 2
                                    ? 0
                                    :
                                aplikan?.bol_cama === 0
                                    ? 0
                                    : aplikan?.bonus_daftar_inter.fee_inter ?? 0;

                            const bonusGelombangInter = program == 2
                                    ? 0
                                    :
                                aplikan?.bol_cama === 0
                                    ? 0
                                    : aplikan?.bonus_gelombang_inter.fee_inter ?? 0;

                            const pendaftaran =  program == 2
                                    ? data?.tgl_trs_registrasi
                                    :
                                aplikan?.bol_cama === 1 &&
                                aplikan?.cama?.pendaftaran?.dt_tgl_transaksi
                                    ? aplikan.cama.pendaftaran?.dt_tgl_transaksi
                                    : "0";

                                   // console.log('bonusGelombangReg', bonusGelombangReg);
                                    

                            return (
                                <DaftarMahasiswaItemList
                                    key={data.id}
                                    nomer={nomer + index}
                                    id={data.id}
                                    namaLengkap={data.str_nama}
                                    tahun={data.str_kd_aplikan}
                                    jurusan={jurusan}
                                    email={data.str_email}
                                    informasi={data.informasi}
                                    noHp={data.no_hp}
                                    status={status}
                                    total={data.total}
                                    tglDaftar={data.tgl_daftar}
                                    gelombang={gelombang}
                                    bonusDaftarReg={bonusDaftarReg}
                                    bonusGelombangReg={bonusGelombangReg}
                                    bonusDaftarInter={bonusDaftarInter}
                                    bonusGelombangInter={bonusGelombangInter}
                                    pendaftaran={pendaftaran}
                                />
                            );
                        })

                    )}

                </tbody>
            </table>
        </div>
    );
}