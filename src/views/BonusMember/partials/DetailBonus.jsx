import React from "react";
import {showFormattedDate} from "@/utils/FormatTanggal";


import {rupiah} from "@/utils/currency";

export default function DetailBonus({ detailBonus , program}) {

    

 
   var gelombang = 0;
   if(program == 1 || program == 0){
            if(detailBonus?.aplikan?.bonus_gelombang_reg == 0){

                gelombang = parseInt(detailBonus?.aplikan?.bonus_daftar_reg.bonus_daftar ?? 0);

            }else{

                gelombang = parseInt(detailBonus?.aplikan?.bonus_gelombang_reg.bonus_registrasi ?? 0);
            }
    }else{

            if(detailBonus.bonus_gelombang_reg == 0){

               gelombang =  parseInt(detailBonus.bonus_daftar_reg?.bonus_daftar ?? 0);
            }else{

                gelombang = parseInt(detailBonus.bonus_gelombang_reg?.bonus_registrasi ?? 0);

                //console.log('bonus', gelombang);
                
            }
    }
  //
   const total =   gelombang;

  
   




    return (
        <tr>
            <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                   { program == 2 ? detailBonus?.str_nm_cm :    detailBonus?.str_nm_aplikan}
            </td>
            <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                {detailBonus.str_imel}
            </td>
            <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                {  program == 2 ? detailBonus?.gelombang ? detailBonus?.gelombang.str_nm_gel : ''   :    detailBonus?.aplikan?.gelombang ? detailBonus?.aplikan?.gelombang?.str_nm_gel : ''}
            </td>
            
            <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                {  program == 2 ?  detailBonus?.bonus_gelombang_reg?.bonus_registrasi ? rupiah(detailBonus?.bonus_gelombang_reg?.bonus_registrasi) : 0    :  detailBonus?.aplikan?.bonus_gelombang_reg?.bonus_registrasi ? rupiah(detailBonus?.aplikan?.bonus_gelombang_reg?.bonus_registrasi) : 0}
            </td>
            <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                {   program == 2 ?  detailBonus ? ( detailBonus?.mahasiswa !== null ? detailBonus?.tgl_daftar : 0) : 0   : detailBonus?.aplikan?.cama ? ( detailBonus?.aplikan?.cama?.mahasiswa !== null ? detailBonus?.aplikan?.tgl_daftar : 0) : 0}
            </td>
            <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                {rupiah(total)}
            </td>



        </tr>
    )
}
