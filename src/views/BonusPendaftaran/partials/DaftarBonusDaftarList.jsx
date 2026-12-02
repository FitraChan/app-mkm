import React from "react";
import DaftarBonusDaftarItemList from "@/views/BonusPendaftaran/partials/DaftarBonusDaftarItemList";

export default function DaftarBonusDaftarList({ nomer, daftarBonusDaftar,onAfterAddUpdateDelete }) {
console.log('daftarBonusDaftar',daftarBonusDaftar);



  var nama;
    return(
        <div className="overflow-x-auto">
            <table className="table table-striped">
                <thead>
                <tr>
                    <th className="whitespace-nowrap">Nomer</th>
                    <th className="whitespace-nowrap">Nama Gelombang</th>
                    <th className="whitespace-nowrap">Jenis</th>
                    <th className="whitespace-nowrap">Tahun Ajaran</th>
                    <th className="whitespace-nowrap">Bonus Daftar</th>
                    <th className="whitespace-nowrap">Bonus Registrasi</th>
                    <th className="whitespace-nowrap">AKsi</th>

                </tr>
                </thead>
                <tbody>
                {

                        daftarBonusDaftar.map((data, index) => (

                        //  console.log(data);


                          data.bonus.map((data2,index2) => (
      index2 == 0 ?
                            <DaftarBonusDaftarItemList
                                nomer={nomer++}
                                id = {data2.id}
                                kdGel = {data2.str_kd_gel}
                                namaGelombang={data.str_nm_gel}
                                thnAjaran={data.str_thn_ajaran}
                                bonusDaftar={data2.bonus_daftar}
                                bonusRegistrasi={data2.bonus_registrasi}
                                onAfterUpdateDelete={onAfterAddUpdateDelete}
                                idItem ={data2.id_item}
                                panjang = {data.bonus.length}
                                groupGelombang = {data.str_kd_group_gel}
                            />
                            :

                            <DaftarBonusDaftarItemList
                                nomer={nomer++}
                                id = {data2.id}
                                kdGel = {data2.str_kd_gel}
                                namaGelombang={0}
                                thnAjaran={0}
                                bonusDaftar={data2.bonus_daftar}
                                bonusRegistrasi={data2.bonus_registrasi}
                                onAfterUpdateDelete={onAfterAddUpdateDelete}
                                idItem ={data2.id_item}
                                panjang = {data.bonus.length}
                                groupGelombang = {data.str_kd_group_gel}
                            />

                          //  data.str_nm_gel = '';

                          ))

                        ))

                }
                </tbody>
            </table>
        </div>
    )
}
