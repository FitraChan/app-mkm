import React from "react";
import DaftarMemberItemList from "@/views/DaftarMember/partials/DaftarMemberItemList";
import PaginationDaftarMember from "@/views/DaftarMember/partials/PaginationDaftarMember";


export default function DaftarMahasisist({ daftarMember, onAfterUpdateAdmin,  setAlert, setMessage, setStatus, nomer,limit,paginate,currentPage,total }) {
    const dataMember = daftarMember.filter((data) => data.id !== '1');

    var halamanAwal = (currentPage > 1) ? (currentPage * limit) - limit : 0;

    return(
      <div className="overflow-auto lg:overflow-visible -mt-3">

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
                    dataMember.length > 0 ? (
                        dataMember.map((data, index) => (
                            <DaftarMemberItemList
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
                    ): <p>calon Member kosong</p>
                }
                </tbody>
            </table>

            <PaginationDaftarMember
                total={total}
                limit={limit}
                currentPage={currentPage}

                paginate ={paginate} />
        </div>
    )
}
