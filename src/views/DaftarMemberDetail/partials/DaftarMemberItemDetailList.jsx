import numberFormat from "@/utils/numberFortmat";

export default function DaftarMemberItemDetailList({ nomer, id, namaLengkap, foto, email, alamat, noHp, daftarReg, gelombangReg }) {
    return (
       <>
           <tr>
               <td>{nomer + 1}</td>
               <td>{namaLengkap}</td>
               <td>{email}</td>
               <td>{noHp}</td>
               <td>{daftarReg === 0 ? 0: numberFormat(daftarReg.fee_reguler)}</td>
               <td>{gelombangReg === 0 ? 0 : numberFormat(gelombangReg.fee_reguler)}</td>
           </tr>


       </>
    )
}
