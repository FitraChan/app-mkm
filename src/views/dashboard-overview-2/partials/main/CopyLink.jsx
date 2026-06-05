import {Lucide, Tippy} from "@/base-components";
import phoneIllustrationUrl from "@/assets/images/phone-illustration.svg";
import {useState} from "react";

export default function CopyLink({ profile }) {
    const [copied, setCopied] = useState("");
    const link = `https://siap.stikom-bali.ac.id/default.aspx?ref=${profile.id}`;

    function onHandleCopy(event) {
       event.preventDefault();
        const textToCopy = event.target.value;
        navigator.clipboard.writeText(textToCopy)
            .then(() => {
                alert('Berhasil di kopi ', textToCopy);
                // Lakukan tindakan lain yang diinginkan setelah penyalinan berhasil
            })
            .catch((error) => {
                alert('Gagal menyalin:', error);
                // Lakukan tindakan lain jika penyalinan gagal
            });
    }

    return (
        <div className="col-span-12 lg:col-span-6 mt-6">
            <div className="box p-8 relative overflow-hidden intro-y p-5">
                <div className="leading-[2.15rem] w-full text-primary dark:text-white text-xl -mt-3">
                    Selamat Datang Stikomers{" "}
                </div>
                <div className="w-full leading-relaxed text-slate-500 mt-2">

                    Share link dan rekomendasikan temanmu untuk daftar di ITB STIKOM Bali. Dapatkan komisi setiap pendaftaran
                </div>
                <Tippy
                    tag="div"
                    className="w-50 relative mt-6 cursor-pointer"
                    content="Copy referral link"
                >
                    <input
                        type="text"
                        className="form-control"
                        value={link}
                        onClick={onHandleCopy}
                    />
                    <Lucide
                        icon="Copy"
                        className="absolute right-0 top-0 bottom-0 my-auto mr-4 w-4 h-4"
                    />
                </Tippy>
                <img
                    className="hidden sm:block absolute top-0 right-0 w-1/2 mt-1 -mr-12"
                    alt="Midone Tailwind HTML Admin Template"
                    src={phoneIllustrationUrl}
                />
            </div>
        </div>
    )
}