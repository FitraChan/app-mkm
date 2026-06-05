import React, {useEffect, useState} from "react";
import {getTahunAjaran} from "@/utils/api";

export default function TahunAjaranDaftarAplikan({ handleIdTahunAjaran }) {
    const [tahunAjaran,setTahunAjaran] = useState([]);

    useEffect(() => {
        getTahunAjaran().then((data) => {

        //  console.log(data);
            setTahunAjaran(data);
        })
    }, []);

    return (
        <select className="w-30 form-select mt-3 sm:mt-0 ml-2" onChange={handleIdTahunAjaran}>
            <option  value="#">semua tahun ajaran</option>
            {
                tahunAjaran.map((data, index) => (
                    <option key={index} value={data.id}>{data.tahun}</option>
                ))
            }
        </select>
    )
}
