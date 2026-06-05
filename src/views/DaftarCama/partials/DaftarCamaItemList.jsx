import React, {useState} from "react";
import {LoadingIcon, Lucide, Modal, ModalBody, ModalFooter, ModalHeader, Tippy} from "@/base-components";
import noFoto from "@/assets/images/noFoto.png";
//import {IMAGE_URL} from "@/utils/api";
import {Link} from "react-router-dom";
import jsPDF from "jspdf";
import {parseInt} from "lodash";
import {showFormattedDate} from "@/utils/FormatTanggal";
import {rupiah} from "@/utils/currency";
import postedAt from "@/utils/PostedAt";
import formatRupiah from "@/utils/FormatRupiah";


export default function DaftarCamaItemList({ nomer, namaLengkap, alamat, gelombang,noHp,email}) {

    return (
       <>
           <tr>
               <td>{nomer + 1}</td>
               <td>{namaLengkap}</td>
               <td>{alamat}</td>
               <td>{gelombang}</td>
               <td>{noHp}</td>
               <td>{email}</td>
           </tr>


       </>
    )
}
