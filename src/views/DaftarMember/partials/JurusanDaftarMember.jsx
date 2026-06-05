import React, {useEffect, useState} from "react";
import {getJurusan} from "@/utils/api";

export default function JurusanDaftarMember({ handleJurusan }) {
    const [jurusan, setJurusan] = useState([]);

    useEffect(() => {
        getJurusan(1000).then(({ data }) => {
            setJurusan(data)
        })
    }, []);

    return (
        <select className="w-30 form-select mt-3 sm:mt-0 ml-2" onChange={handleJurusan}>
            <option  value="#">semua jurusan</option>
            {
                jurusan.map((data, index) => (
                    <option key={index} value={data.id}>{data.namaJurusan}</option>
                ))
            }
        </select>
    )
}
