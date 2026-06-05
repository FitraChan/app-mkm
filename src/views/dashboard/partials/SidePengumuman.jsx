import React, {useEffect, useState} from "react";
import {Lucide, Tippy} from "@/base-components";
import {getTopMember} from "@/utils/api";
import {parseInt} from "lodash";

export default function SidePengumuman({ total }) {
    const [topMember, setTopMember] = useState([]);

    useEffect(() => {
        getTopMember().then(({ data }) => {
            setTopMember(data);
            console.log(data)
        })
    }, []);

    return (
        <div className="col-span-12 lg:col-span-6">
            <div className="report-box-2 intro-y">
                <div className="box sm:flex p-5">
                    <div className="px-8 py-12 flex flex-col justify-center flex-1">
                        <Lucide
                            icon="ShoppingBag"
                            className="w-10 h-10 text-warning"
                        />
                        <div className="relative text-3xl font-medium mt-12 pl-4 ml-0.5">
                      <span className="absolute text-2xl font-medium top-0 left-0 -ml-0.5">
                        +
                      </span>
                            {total}
                        </div>
                        {/*<Tippy*/}
                        {/*    tag="div"*/}
                        {/*    className="report-box-2__indicator bg-success cursor-pointer"*/}
                        {/*    content="47% Higher than last month"*/}
                        {/*>*/}
                        {/*    +5 <Lucide icon="ChevronUp" className="w-4 h-4 ml-0.5" />*/}
                        {/*</Tippy>*/}
                        <div className="mt-4 text-slate-500">
                           Total Seluruh Member
                        </div>
                    </div>
                    <div className="px-8 py-12 flex flex-col justify-center flex-1 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-darkmode-300 border-dashed">
                        <div className="text-slate-500 text-xs">
                            3 MEMBER APLIKAN TERBANYAK
                        </div>
                        {
                            topMember.map((data) => (
                                <div className="mt-1.5 flex items-center">
                                    <Tippy
                                        tag="div"
                                        className="text-success flex text-xs font-medium cursor-pointer ml-2"
                                        content="0.1% Lower than last month"
                                    >
                                        <Lucide icon="Users" className="w-4 h-4 mr-5" />
                                    </Tippy>
                                    <div className="text-base">{data.name}</div>
                                    <Tippy
                                        tag="div"
                                        className="text-success flex text-xs font-medium cursor-pointer ml-2"
                                        content="2% Lower than last month"
                                    >
                                        {parseInt(data.jumlah_aplikan) + parseInt(data.jumlah_cama) + parseInt(data.jml_mahasiswa)} Rekrut

                                    </Tippy>

                                </div>
                            ))
                        }

                        <div className="text-slate-500 text-xs mt-5">
                            3 MEMBER FEE TERBANYAK
                        </div>
                        {
                            topMember.map((data) => (
                                <div className="mt-1.5 flex items-center">
                                    <Tippy
                                        tag="div"
                                        className="text-success flex text-xs font-medium cursor-pointer ml-2"
                                        content="0.1% Lower than last month"
                                    >
                                        <Lucide icon="Users" className="w-4 h-4 mr-5" />
                                    </Tippy>
                                    <div className="text-base">{data.name}</div>
                                    <Tippy
                                        tag="div"
                                        className="text-success flex text-xs font-medium cursor-pointer ml-2"
                                        content="0.1% Lower than last month"
                                    >
                                        {data.jumlah_aplikan } rekrut
                                    </Tippy>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}