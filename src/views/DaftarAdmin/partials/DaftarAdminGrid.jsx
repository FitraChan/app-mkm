import DaftarAdminItem from "@/views/DaftarAdmin/partials/DaftarAdminItem";

export default function DaftarAdminGrid({ daftarAdmin }) {
    return (
        <div className="grid grid-cols-12 gap-6 mt-5">
            {
                daftarAdmin.length > 0 ? (
                    daftarAdmin.map((data, index) => (
                        <DaftarAdminItem
                            nomer={index}
                            id={data.id}
                            // tahunAjaran={data.tahunAjaran === null ? "null": data.tahunAjaran.thn_ajaran}
                            namaLengkap={data.name}
                            // jurusan={data.idJurusan.nama_jurusan}
                            // foto={data.foto}
                            // noHp={data.no_hp}
                            email={data.nim}
                        />
                    ))
                ): <p>daftar member kosong</p>
            }
        </div>
    )
}
