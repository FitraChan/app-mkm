import DaftarAplikanItem from "@/views/DaftarAplikan/partials/DaftarAplikanItem";

export default function DaftarAplikanGrid({ daftarAplikan }) {
    return (
        <div className="grid grid-cols-12 gap-6 mt-5">
            {
                daftarAplikan.length > 0 ? (
                    daftarAplikan.map((data, index) => (
                        <DaftarAplikanItem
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
                ): <p>daftar aplikan kosong</p>
            }
        </div>
    )
}
