import React, {useEffect, useState} from "react";
import {getGelombang} from "@/utils/api";

export default function S1danS2({ handleProgram }) {
   

    return (
        <select className="w-30 form-select mt-3 sm:mt-0 ml-2" onChange={handleProgram}>
            <option  value="0">Program S1 / S2</option>
            <option  value="1">Program S1</option>
            <option  value="2">Program S2</option>


           
        </select>
    )
}
