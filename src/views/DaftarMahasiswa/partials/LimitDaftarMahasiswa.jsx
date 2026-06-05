import React, {useState} from "react";

export default function LimitDaftarMahasiswa({ limits, handleLimit }) {
    const [limit, setLimit] = useState([10,100,1000, 10000]);

    return (
        <select className="w-20 form-select box mt-3 sm:mt-0" value={limits} onChange={handleLimit}>
            {
                limit.map((data, index) => (
                    <option key={index} value={data}>{data}</option>
                ))
            }
        </select>
    )
}