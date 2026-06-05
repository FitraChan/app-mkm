import {Lucide} from "@/base-components";
import {useState} from "react";
import DetailPengumuman from "@/views/pengumuman/DetailPengumuman";

function Main({ dataPengumuman }) {
    const [detail, setDetail] = useState(false);
    const [gambar, setGambar] = useState('');
    const [judul, setJudul] = useState('');
    const [isiPengumuman, setIsiPengumuman] = useState('');
    const [createdAt, setCretedAt] = useState('');

    function onClickDetail(gambar, judul, isiPengumuman, createdAt) {
        setDetail(true);
        setGambar(gambar);
        setJudul(judul);
        setIsiPengumuman(isiPengumuman);
        setCretedAt(createdAt);
    }

    return (
        <>
            <div className="grid grid-cols-12 gap-6 mt-5">
                {dataPengumuman.length === 0 ? (<p className="text-lg font-medium mr-auto">Belum ada pengumuman</p>):  dataPengumuman.map((data, index) => (
                    <div
                        key={index}
                        className="intro-y col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
                    >
                        <div className="box">
                            <div className="p-5">
                                <div className="h-40 2xl:h-56 image-fit rounded-md overflow-hidden before:block before:absolute before:w-full before:h-full before:top-0 before:left-0 before:z-10 before:bg-gradient-to-t before:from-black before:to-black/10">
                                    <img
                                        alt="Midone - HTML Admin Template"
                                        className="rounded-md"
                                        src={data.gambar}
                                    />

                                    <div className="absolute bottom-0 text-white px-5 pb-6 z-10">
                                        <a href="" className="block font-medium text-base">
                                            {data.judul}
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-center lg:justify-end items-center p-5 border-t border-slate-200/60 dark:border-darkmode-400">
                                <button className="flex items-center text-primary mr-auto"
                                        onClick={() => onClickDetail(data.gambar, data.judul, data.isi_pengumuman, data.createdAt)}>
                                    <Lucide icon="Eye" className="w-4 h-4 mr-1" /> Detail
                                </button>
                            </div>
                        </div>


                    </div>
                ))}
            </div>

            <DetailPengumuman
                setDetail={setDetail}
                detail={detail}
                judul={judul}
                gambar={gambar}
                isiJudul={isiPengumuman}
                createdAt={createdAt}
            />
        </>
    );
}

export default Main;
