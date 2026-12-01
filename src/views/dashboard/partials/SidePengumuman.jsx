import React, { useEffect, useState } from "react";
import { Lucide, Tippy } from "@/base-components";
import { getTopMember } from "@/utils/api";

export default function SidePengumuman({ total }) {
    const [topMember, setTopMember] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTopMember = async () => {
            try {
                const response = await getTopMember();

                console.log("Response Top Member:", response.data);

                // Mengantisipasi response berupa array atau object data
                const result = Array.isArray(response.data)
                    ? response.data
                    : Array.isArray(response.data?.data)
                        ? response.data.data
                        : [];

                setTopMember(result);

            } catch (error) {
                console.error("Gagal mengambil Top Member:", error);
                setTopMember([]);
            } finally {
                setLoading(false);
            }
        };

        fetchTopMember();
    }, []);

    // Menghitung total rekrut
    const getTotalRekrut = (data) => {
        return (
            (Number(data.jumlah_aplikan) || 0) +
            (Number(data.jumlah_cama) || 0) +
            (Number(data.jml_mahasiswa) || 0)
        );
    };

    return (
        <div className="col-span-12 lg:col-span-6">
            <div className="report-box-2 intro-y">
                <div className="box sm:flex p-5">

                    {/* TOTAL MEMBER */}
                    <div className="px-8 py-12 flex flex-col justify-center flex-1">

                        <Lucide
                            icon="ShoppingBag"
                            className="w-10 h-10 text-warning"
                        />

                        <div className="relative text-3xl font-medium mt-12 pl-4 ml-0.5">
                            <span className="absolute text-2xl font-medium top-0 left-0 -ml-0.5">
                                +
                            </span>

                            {Number(total) || 0}
                        </div>

                        <div className="mt-4 text-slate-500">
                            Total Seluruh Member
                        </div>

                    </div>

                    {/* TOP MEMBER */}
                    <div className="px-8 py-12 flex flex-col justify-center flex-1 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-darkmode-300 border-dashed">

                        {/* 3 MEMBER APLIKAN TERBANYAK */}
                        <div className="text-slate-500 text-xs">
                            3 MEMBER APLIKAN TERBANYAK
                        </div>

                        {loading ? (
                            <div className="mt-3 text-slate-400 text-sm">
                                Memuat data...
                            </div>
                        ) : topMember.length > 0 ? (
                            topMember.slice(0, 3).map((data, index) => (
                                <div
                                    key={data.id ?? index}
                                    className="mt-1.5 flex items-center"
                                >
                                    <Tippy
                                        tag="div"
                                        className="text-success flex text-xs font-medium cursor-pointer ml-2"
                                        content="Jumlah rekrut"
                                    >
                                        <Lucide
                                            icon="Users"
                                            className="w-4 h-4 mr-5"
                                        />
                                    </Tippy>

                                    <div className="text-base">
                                        {data.name}
                                    </div>

                                    <div className="text-success text-xs font-medium ml-2">
                                        {getTotalRekrut(data)} Rekrut
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="mt-3 text-slate-400 text-sm">
                                Tidak ada data member.
                            </div>
                        )}

                        {/* 3 MEMBER FEE TERBANYAK */}
                        <div className="text-slate-500 text-xs mt-5">
                            3 MEMBER FEE TERBANYAK
                        </div>

                        {loading ? (
                            <div className="mt-3 text-slate-400 text-sm">
                                Memuat data...
                            </div>
                        ) : topMember.length > 0 ? (
                            topMember.slice(0, 3).map((data, index) => (
                                <div
                                    key={`fee-${data.id ?? index}`}
                                    className="mt-1.5 flex items-center"
                                >
                                    <Tippy
                                        tag="div"
                                        className="text-success flex text-xs font-medium cursor-pointer ml-2"
                                        content="Jumlah aplikan"
                                    >
                                        <Lucide
                                            icon="Users"
                                            className="w-4 h-4 mr-5"
                                        />
                                    </Tippy>

                                    <div className="text-base">
                                        {data.name}
                                    </div>

                                    <div className="text-success text-xs font-medium ml-2">
                                        {(Number(data.jumlah_aplikan) || 0)} Rekrut
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="mt-3 text-slate-400 text-sm">
                                Tidak ada data fee member.
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}