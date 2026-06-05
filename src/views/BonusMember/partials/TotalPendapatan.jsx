import React from "react";

export default function TotalPendapatan({ data, nama }) {


  //console.log(data);
    const total = data.map((data) => data.fee_reguler)
    return (
        <div className="px-5 sm:px-20 pb-10 sm:pb-20 flex flex-col-reverse sm:flex-row">
            <div className="text-center sm:text-left mt-10 sm:mt-0">
                <div className="text-lg text-primary font-medium mt-2">
                    { nama }
                </div>
            </div>
            <div className="text-center sm:text-right sm:ml-auto">
                <div className="text-base text-slate-500">Total Pendapatan</div>
                <div className="text-xl text-primary font-medium mt-2">
                    { total }
                </div>
            </div>
        </div>
    )
}
