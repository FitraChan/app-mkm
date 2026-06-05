import DaftarMahasiswaItem from "@/views/DaftarMahasiswa/partials/DaftarMahasiswaItem";

export default function DaftarMahasiswaGrid({ daftarMahasiswa }) {
    return (
        <div className="grid grid-cols-12 gap-6 mt-5">
            {
                daftarMahasiswa.length > 0 ? (
                    daftarMahasiswa.map((data, index) => (
                        <DaftarMahasiswaItem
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
                ): <p>daftar mahasiswa kosong</p>
            }
        </div>
    )
}

