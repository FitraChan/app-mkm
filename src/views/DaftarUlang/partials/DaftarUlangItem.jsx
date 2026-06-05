import React from "react";
import {Lucide, Tippy} from "@/base-components";
import {Link} from "react-router-dom";
import {IMAGE_URL} from "@/utils/api";

export default function DaftarUlangItem({ id, nomer, noDaftar, namaLengkap,foto, tmpDaftar, jurusan, idGelombang, status, onAfterUpdateDelete }) {

    return (
        <tr>
            <td>{nomer + 1}</td>
            <td className="!py-4">
                <div className="flex items-center">
                    <div className="w-10 h-10 image-fit zoom-in">
                        <Tippy
                            tag="img"
                            alt="Midone - HTML Admin Template"
                            className="rounded-lg border-2 border-white shadow-md tooltip"
                            src={`${IMAGE_URL}/${foto}`}
                            content={`Uploaded at ${namaLengkap}`}
                        />
                    </div>
                    <a
                        href=""
                        className="font-medium whitespace-nowrap ml-4"
                    >
                        {namaLengkap}
                    </a>
                </div>
            </td>
            <td>{noDaftar}</td>
            <td>{jurusan}</td>
            <td>{tmpDaftar}</td>
            <td>{idGelombang}</td>
            <td>{status}</td>
            <td>
                <div className="flex justify-center items-center">
                   <Link to={`/form-daftar-ulang/${id}`} >
                       <button
                           className="flex items-center text-primary "

                       >
                           <Lucide icon="Printer" className="w-4 h-4 mr-1" /> Bayar

                       </button>
                   </Link>
                </div>

            </td>
        </tr>
    )
}