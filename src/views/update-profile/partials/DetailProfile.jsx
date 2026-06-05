import React from "react";
//import {IMAGE_URL} from "@/utils/api";

export default function DetailProfile({ foto, namaLengkap, email }) {
    return (
        <div className="col-span-12 lg:col-span-4 2xl:col-span-3 flex lg:block flex-col-reverse">
            <div className="intro-y box mt-5">
                <div className="relative flex items-center p-5">
                    <div className="w-12 h-12 image-fit">
                        <img
                            alt="Midone Tailwind HTML Admin Template"
                            className="rounded-full"
                            src={`${foto}`}
                        />
                    </div>
                    <div className="ml-4 mr-auto">
                        <div className="font-medium text-base">
                            {namaLengkap}
                        </div>
                        <div className="text-slate-500">{email}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}