import React from "react";
import logoUrl from "@/assets/images/BG_stikom_bali.jpg";
import logoStikom from "@/assets/images/logostikom.png"
export default function LoginInfo() {
    return (
    <div className="hidden xl:flex flex-col min-h-screen">
        <a href="https://mgm.stikom-bali.ac.id/" className="-intro-x flex items-center pt-5">
            <img
                alt="Midone Tailwind HTML Admin Template"
                className="w-12"
                src={logoStikom}
            />
            <span className="text-white text-lg ml-3"></span>
        </a>
        <div className="my-auto">
            <a href="https://mgm.stikom-bali.ac.id/">
                <img
                    alt="Midone Tailwind HTML Admin Template"
                    className="-intro-x w-1/2 -mt-16"
                    src={logoUrl}
                />
            </a>
            <div className="-intro-x text-white font-medium text-4xl leading-tight mt-10">
                Selamat Datang Di Program<br />
                MGM ITB Stikom Bali
            </div>
            <div className="-intro-x mt-5 text-lg text-white text-opacity-70 dark:text-slate-400">
                Harap Login Terlebih Dahulu
            </div>
        </div>
    </div>

    )
}

// selamat datang di proggram mgm stikom bali