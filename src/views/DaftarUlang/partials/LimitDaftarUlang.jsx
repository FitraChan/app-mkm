import React, {useState} from "react";

export default function LimitDaftarUlang({ limits, handleLimit }) {
    const [limit, setLimit] = useState([10,100,1000, 10000]);

    return (
        <select className="w-20 form-select mt-3 sm:mt-0 ml-2" value={limits} onChange={handleLimit}>
            {
                limit.map((data, index) => (
                    <option key={index} value={data}>{data}</option>
                ))
            }
        </select>
    )
}