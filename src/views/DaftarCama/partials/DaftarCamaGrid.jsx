import DaftarCamaItem from "@/views/DaftarCama/partials/DaftarCamaItem";

export default function DaftarCamaGrid({ daftarCama }) {
    return (
        <div className="grid grid-cols-12 gap-6 mt-5">
            {
                daftarCama.length > 0 ? (
                    daftarCama.map((data, index) => (
                        <DaftarCamaItem
                            nomer={index}
                            id={data.id}
                            // tahunAjaran={data.tahunAjaran === null ? "null": data.tahunAjaran.thn_ajaran}
                            namaLengkap={data.namaLengkap}
                            // jurusan={data.idJurusan.nama_jurusan}
                            // foto={data.foto}
                            // noHp={data.no_hp}
                            nim={data.nim}
                        />
                    ))
                ): <p>daftar cama kosong</p>
            }
        </div>
    )
}
