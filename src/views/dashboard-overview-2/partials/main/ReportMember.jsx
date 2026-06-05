import {Lucide, Tippy} from "@/base-components";
import {useEffect, useState} from "react";
import {getBonus, getPdf} from "@/utils/api";
import {rupiah} from "@/utils/currency";
import formatRupiah from "@/utils/FormatRupiah";

/* Fungsi formatRupiah */

export default function ReportMember() {
    const [jmlMahasiswa, setJmlMahasiswa] = useState('');
    const [jmlAplikan, setJmlAplikan] = useState('');
    const [jmlCama, setJmlCama] = useState('');
    const [bonus, setBonus] = useState('');


    useEffect(() => {
        getBonus().then(({data}) => {
            // data.map((data) => setBonus(data.total));

        //    console.log(data);
        setBonus(data.total)
        })
    }, []);

  //  var total = 0;

  //  console.log(bonus);

  //  const totalBonus = () => {
 //console.log(bonus);

       var total = 0;

          for (var i = 0; i < bonus.length; i++) {

            total += bonus[i].bonus;
          }

    useEffect(() => {
        getPdf().then(({ data }) => {
            setJmlAplikan(data);

        })
    }, []);

    var totAplikan = 0;
    var totCama = 0;
    var totMhs = 0;

    for (var i = 0; i < jmlAplikan.length; i++) {

      totAplikan +=  parseInt(jmlAplikan[i].jumlah_aplikan);
       totCama += parseInt(jmlAplikan[i].jumlah_cama);
       totMhs += parseInt(jmlAplikan[i].jml_mahasiswa);


    }


    return (
        <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 mt-8">
                <div className="intro-y flex items-center h-10">
                    <h2 className="text-lg font-medium truncate mr-5">
                        General Report
                    </h2>
                    <a href="" className="ml-auto flex items-center text-primary">
                        <Lucide icon="RefreshCcw" className="w-4 h-4 mr-3" /> Reload
                        Data
                    </a>
                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">
                    <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                        <div className="report-box zoom-in">
                            <div className="box p-5">
                                <div className="flex">
                                    <Lucide
                                        icon="Users"
                                        className="report-box__icon text-primary"
                                    />
                                </div>
                                <div className="text-2xl font-medium leading-8 mt-6">
                                    {totAplikan}
                                </div>
                                <div className="text-base text-slate-500 mt-1">
                                    Jumlah Aplikan
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                        <div className="report-box zoom-in">
                            <div className="box p-5">
                                <div className="flex">
                                    <Lucide
                                        icon="Users"
                                        className="report-box__icon text-warning"
                                    />
                                </div>
                                <div className="text-2xl font-medium leading-8 mt-6">
                                    {totCama}
                                </div>
                                <div className="text-base text-slate-500 mt-1">
                                    Jumlah Cama
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                        <div className="report-box zoom-in">
                            <div className="box p-5">
                                <div className="flex">
                                    <Lucide
                                        icon="Users"
                                        className="report-box__icon text-pending"
                                    />
                                </div>
                                <div className="text-2xl font-medium leading-8 mt-6">
                                    {totMhs}
                                </div>
                                <div className="text-base text-slate-500 mt-1">
                                    Jumlah Mahasiswa
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                        <div className="report-box zoom-in">
                            <div className="box p-5">
                                <div className="flex">
                                    <Lucide
                                        icon="Wallet"
                                        className="report-box__icon text-success"
                                    />

                                </div>
                                <div className="text-2xl font-medium leading-8 mt-6">
                                    {formatRupiah(total.toString(), "Rp.")}
                                </div>
                                <div className="text-base text-slate-500 mt-1">
                                    total bonus
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
