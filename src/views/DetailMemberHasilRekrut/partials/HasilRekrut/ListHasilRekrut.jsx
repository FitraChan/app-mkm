import React from "react";
import HasilRekrutItem from "@/views/DetailMemberHasilRekrut/partials/HasilRekrut/HasilRekrutItem";
import PaginationHasilRekrut from "@/views/DetailMemberHasilRekrut/partials/HasilRekrut/PaginationHasilRekrut";

export default function ListHasilRekrut({ daftarMember, keyword, keywordChange, total, limit, currentPage, paginate, program }) {

console.log('daftarMember',daftarMember);


    var halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;

    return (
        <div className="col-span-12 lg:col-span-7 2xl:col-span-8 mt-5">
            <div className="box p-5 rounded-md">
                <div className="flex items-center border-b border-slate-200/60 dark:border-darkmode-400 pb-5 mb-5">
                    <div className="flex flex-col sm:flex-row ">
                        <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto">
                            <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">
                                <label className="w-12 flex-none xl:w-auto xl:flex-initial mr-2">
                                    Search
                                </label>
                                <input
                                    id="tabulator-html-filter-value"
                                    value={keyword}
                                    onChange={() => keywordChange(event.target.value)}
                                    type="text"
                                    className="form-control sm:w-40 2xl:w-full mt-2 sm:mt-0"
                                    placeholder="Search..."
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="overflow-auto lg:overflow-visible -mt-3">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th className="whitespace-nowrap !py-5">No</th>
                                <th className="whitespace-nowrap !py-5">Nama</th>
                                <th className="whitespace-nowrap !py-5">Status</th>
                                <th className="whitespace-nowrap text-right">Email</th>
                                <th className="whitespace-nowrap text-right">No Hp</th>
                                <th className="whitespace-nowrap text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                daftarMember.map((data, index) => {

                                    // PROGRAM 1
                                    if (Number(program) === 1 || Number(program) === 0) {

                                        return (
                                            data.aplikan === null ?

                                                <HasilRekrutItem
                                                    key={data.id}
                                                    no={halamanAwal++}
                                                    index={index}
                                                    id={data.id}
                                                    namaLengkap={data.str_nm_aplikan}
                                                    status={0}
                                                    email={data.str_email}
                                                    alamat={data.str_alamat_asal}
                                                    noHp={data.str_no_hp}
                                                    foto={data.gambar}
                                                    program = {1}
                                                    str_kd_cm = {""}
                                                />

                                                :

                                                <HasilRekrutItem
                                                    key={data.id}
                                                    no={halamanAwal++}
                                                    index={index}
                                                    id={data.id}
                                                    namaLengkap={data.str_nm_aplikan}
                                                    status={data.aplikan.cama}
                                                    email={data.str_email}
                                                    alamat={data.str_alamat_asal}
                                                    noHp={data.str_no_hp}
                                                    foto={data.gambar}
                                                    daftarReg={
                                                        data.aplikan.bol_cama === 0
                                                            ? ""
                                                            : data.aplikan.bonus_daftar_reg
                                                    }
                                                    gelombangReg={
                                                        data.aplikan.bol_cama === 0
                                                            ? ""
                                                            : data.aplikan.bonus_gelombang_reg
                                                    }
                                                    jurusan={data.aplikan.prodi?.str_nm_prodi}
                                                    program = {1}
                                                    str_kd_cm = {""}
                                                />
                                        );
                                    }

                                    // PROGRAM 2
                                    if (Number(program) === 2) {

                                        return (
                                            <HasilRekrutItem
                                                key={data.id}
                                                no={halamanAwal++}
                                                index={index}
                                                id={data.id}
                                                namaLengkap={
                                                    data.str_nm_mhs ??
                                                    data.str_nm_cm ??
                                                    '-'
                                                }
                                                status={data.str_nm_mhs ? data.str_nm_mhs : 0}
                                                email={
                                                    data.str_imel_mhs ??
                                                    data.str_imel ??
                                                    '-'
                                                }
                                                alamat={data.str_alamat_dps ?? '-'}
                                                noHp={
                                                    data.str_hp_mhs ??
                                                    data.str_hp ??
                                                    '-'
                                                }
                                                foto={data.gambar}
                                                daftarReg={
                                                        data.bonus_daftar_reg
                                                            ? data.bonus_daftar_reg
                                                            : 0
                                                    }
                                                    gelombangReg={
                                                         data.bonus_gelombang_reg
                                                            ? data.bonus_gelombang_reg
                                                            : 0
                                                    }
                                                jurusan={data.prodi?.str_nm_prodi ?? '-'}
                                                program = {2}
                                                str_kd_cm = {data.str_kd_cm}
                                            />
                                        );
                                    }

                                    return null;
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </div>

            <PaginationHasilRekrut
                total={total}
                limit={limit}
                currentPage={currentPage}

                paginate={paginate} />
        </div>
    )
}
