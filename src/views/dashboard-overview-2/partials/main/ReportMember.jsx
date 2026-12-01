import { Lucide, Tippy } from "@/base-components";
import { useEffect, useState } from "react";
import { getBonus, getPdf } from "@/utils/api";
import formatRupiah from "@/utils/FormatRupiah";

export default function ReportMember() {
    const [jmlAplikan, setJmlAplikan] = useState([]);
    const [bonus, setBonus] = useState(0);

    // Ambil data bonus
    useEffect(() => {
        getBonus()
            .then(({ data }) => {
                console.log("Data Bonus:", data);

                setBonus(Number(data.total) || 0);
            })
            .catch((error) => {
                console.error("Gagal mengambil data bonus:", error);
            });
    }, []);

    // Ambil data mahasiswa
    useEffect(() => {
        getPdf()
            .then(({ data }) => {
                console.log("Data PDF:", data);

                setJmlAplikan(Array.isArray(data) ? data : []);
            })
            .catch((error) => {
                console.error("Gagal mengambil data PDF:", error);
            });
    }, []);

    // Hitung total aplikan, cama, mahasiswa
    const totAplikan = jmlAplikan.reduce(
        (total, item) => total + (Number(item.jumlah_aplikan) || 0),
        0
    );

    const totCama = jmlAplikan.reduce(
        (total, item) => total + (Number(item.jumlah_cama) || 0),
        0
    );

    const totMhs = jmlAplikan.reduce(
        (total, item) => total + (Number(item.jml_mahasiswa) || 0),
        0
    );

    return (
        <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 mt-8">
                <div className="intro-y flex items-center h-10">
                    <h2 className="text-lg font-medium truncate mr-5">
                        General Report
                    </h2>

                    <a
                        href=""
                        className="ml-auto flex items-center text-primary"
                    >
                        <Lucide icon="RefreshCcw" className="w-4 h-4 mr-3" />
                        Reload Data
                    </a>
                </div>

                <div className="grid grid-cols-12 gap-6 mt-5">

                    {/* Jumlah Aplikan */}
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

                    {/* Jumlah Cama */}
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

                    {/* Jumlah Mahasiswa */}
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

                    {/* Total Bonus */}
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
                                    {formatRupiah(bonus.toString(), "Rp.")}
                                </div>

                                <div className="text-base text-slate-500 mt-1">
                                    Total Bonus
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}