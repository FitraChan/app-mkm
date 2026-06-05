import React from "react";
import {Highlight, Preview, PreviewComponent, Source} from "@/base-components";
import VerticalBarChart from "@/components/vertical-bar-chart/Main";
import SidePengumuman from "@/views/dashboard/partials/SidePengumuman";

export default function GrafikAplikan({ total, dataGelombang }) {
    console.log(total)

    return (
        <div className="intro-y grid grid-cols-12 gap-12 mt-10">

            <div className="col-span-12 lg:col-span-6">

                <PreviewComponent className="intro-y box">
                    {({ toggle }) => (
                        <>
                            <div className="flex flex-col sm:flex-row items-center p-5 border-b border-slate-200/60 dark:border-darkmode-400">
                                <h2 className="font-medium text-base mr-auto">
                                    Laporan Capaian MGM
                                </h2>
                            </div>
                            <div className="p-5">
                                <Preview>
                                    <VerticalBarChart height={400} dataGelombang={dataGelombang}/>
                                </Preview>
                                <Source>
                                    <Highlight>
                                        {`<VerticalBarChart height={400} />`}
                                    </Highlight>
                                </Source>
                            </div>
                        </>
                    )}
                </PreviewComponent>
            </div>

            <SidePengumuman total={total}/>
        </div>
    )
}
