import DaftarMemberItem from "@/views/DaftarMember/partials/DaftarMemberItem";

export default function DaftarMemberGrid({ daftarMember }) {
    return (
        <div className="grid grid-cols-12 gap-6 mt-5">
            {
                daftarMember.length > 0 ? (
                    daftarMember.map((data, index) => (
                        <DaftarMemberItem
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
