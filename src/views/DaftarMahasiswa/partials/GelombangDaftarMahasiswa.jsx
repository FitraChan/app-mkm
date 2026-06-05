import React, {useEffect, useState} from "react";
import {getGelombang} from "@/utils/api";

export default function GelombangDaftarMahasiswa({ handleGelombang }) {
    const [gelombang,setGelombang] = useState([]);

    useEffect(() => {
        getGelombang().then((data) => {
            setGelombang(data);
        })
    }, []);

    return (
        <select className="w-30 form-select mt-3 sm:mt-0 ml-2" onChange={handleGelombang}>
            <option  value="0">Gelombang</option>
            {
                gelombang.map((data, index) => (
                    <option key={index} value={data.str_kd_gel}>{data.str_nm_gel}</option>
                ))
            }
        </select>
    )
}
