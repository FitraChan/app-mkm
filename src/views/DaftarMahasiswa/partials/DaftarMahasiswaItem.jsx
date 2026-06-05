import React from "react";
import {Lucide, Tippy} from "@/base-components";
import * as $_ from "lodash";
import {faker as $f} from "@/utils";
import {Link} from "react-router-dom";
import noFoto from "@/assets/images/noFoto.png";
import {IMAGE_URL} from "@/utils/api";

export default function DaftarMahasiswaItem({ nomer, id, tahunAjaran, namaLengkap, jurusan, foto, noHp, nim }) {

    return (
        <div className="intro-y col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3" key={nomer}>
            <div className="box">
                <div className="p-5">
                    <div className="h-40 2xl:h-56 image-fit rounded-md overflow-hidden before:block before:absolute before:w-full before:h-full before:top-0 before:left-0 before:z-10 before:bg-gradient-to-t before:from-black before:to-black/10">
                        <img
                            alt="Midone - HTML Admin Template"
                            className="rounded-md"
                            src={foto === null ? noFoto : `${IMAGE_URL}/${foto}`}
                        />
                        <span className="absolute top-0 bg-pending/80 text-white text-xs m-5 px-2 py-1 rounded z-10">
                        Aktif
                    </span>
                        <div className="absolute bottom-0 text-white px-5 pb-6 z-10">
                            <Link to={`/daftar-mahasiswa-detail/${id}`} className="block font-medium text-base">
                                {namaLengkap}
                            </Link>
                            <span className="text-white/90 text-xs mt-3">
                      {nim}
                    </span>
                        </div>
                    </div>
                    <div className="text-slate-600 dark:text-slate-500 mt-5">
                        <div className="flex items-center">
                            <Lucide icon="Link" className="w-4 h-4 mr-2" /> Tahun Ajaran:
                            {tahunAjaran}
                        </div>
                        <div className="flex items-center mt-2">
                            <Lucide icon="Layers" className="w-4 h-4 mr-2" /> Jurusan : {" "}
                            {jurusan}
                        </div>
                        <div className="flex items-center mt-2">
                            <Lucide icon="CheckSquare" className="w-4 h-4 mr-2" />{" "}
                            Nomer Hp:
                            {noHp}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
