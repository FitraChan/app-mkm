import React from "react";
import {Lucide} from "@/base-components";
import {Link} from "react-router-dom";

import formatRupiah from "@/utils/FormatRupiah";
import {toString} from "lodash";

export default function ReportMember({ jumlahAplikan, jumlahCama, jumlahMahasiswa, totalBonus }) {

    return (
        <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 mt-8">
                <div className="grid grid-cols-12 gap-6 mt-5">


                    <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">

                      <Link to={`/daftar-aplikan`}>
                        <div className="report-box zoom-in">
                            <div className="box p-5">
                                <div className="flex">
                                    <Lucide
                                        icon="Users"
                                        className="report-box__icon text-primary"
                                    />
                                </div>
                                <div className="text-2xl font-medium leading-8 mt-6">
                                    {jumlahAplikan}
                                </div>
                                <div className="text-1xl  text-slate-500 mt-1">
                                    Jumlah Aplikan
                                </div>
                            </div>
                        </div>
                            </Link>
                    </div>





                    <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                      <Link to={`/daftar-cama`}>
                        <div className="report-box zoom-in">
                            <div className="box p-5">
                                <div className="flex">
                                    <Lucide
                                        icon="Users"
                                        className="report-box__icon text-warning"
                                    />
                                </div>
                                <div className="text-2xl font-medium leading-8 mt-6">
                                    {jumlahCama}
                                </div>
                                <div className="text-1xl text-slate-500 mt-1">
                                    Jumlah Cama
                                </div>
                            </div>
                        </div>
                          </Link>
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
                                    {jumlahMahasiswa}
                                </div>
                                <div className="text-1xl text-slate-500 mt-1">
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
                                        icon="Book"
                                        className="report-box__icon text-success"
                                    />

                                </div>
                                <div className="text-3xl font-medium leading-8 mt-6">
                                    {formatRupiah(toString(totalBonus), "Rp")}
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
