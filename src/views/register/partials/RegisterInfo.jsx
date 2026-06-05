import React from "react";
import logoUrl from "@/assets/images/logostikom.png";
import illustrationUrl from "@/assets/images/logostikom.png";

export default function RegisterInfo() {
    return (
        <div className="hidden xl:flex flex-col min-h-screen">
            <a href="" className="-intro-x flex items-center pt-5">
                <img
                    alt="Midone Tailwind HTML Admin Template"
                    className="w-6"
                    src={logoUrl}
                />
            </a>
            <div className="my-auto">
                <img
                    alt="Midone Tailwind HTML Admin Template"
                    className="-intro-x w-1/2 -mt-16"
                    src={illustrationUrl}
                />
                <div className="-intro-x text-white font-medium text-4xl leading-tight mt-10">
                    Selamat Datang Di Program<br />
                    MGM ITB Stikom Bali
                </div>
            </div>
        </div>
    )
}