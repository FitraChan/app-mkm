import React, {useEffect, useState} from "react";
import {getTahunAjaran} from "@/utils/api";

export default function TahunAjaranDaftarMahasiswa({ handleIdTahunAjaran }) {
    const [tahunAjaran,setTahunAjaran] = useState([]);

    useEffect(() => {
        getTahunAjaran().then((data) => {
            setTahunAjaran(data);
        })
    }, []);

    return (
        <select className="w-30 form-select mt-3 sm:mt-0 ml-2" onChange={handleIdTahunAjaran}>
            <option  value="0">semua tahun ajaran</option>
            {
                tahunAjaran.map((data, index) => (
                    <option key={index} value={data.tahun}>{data.tahun}/{Number(data.tahun) + 1}</option>
                ))
            }
        </select>
    )
}
