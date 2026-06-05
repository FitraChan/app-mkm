import {useEffect, useState} from "react";
import {getPengumuman} from "@/utils/api";
import PostedAt from "@/utils/PostedAt";
import {Link} from "react-router-dom";

export default function Side() {
    const [judul, setJudul] = useState('');
    const [gambar, setGambar] = useState('');
    const [createdAt, setCreatedAt] = useState('');


    useEffect(() => {
        getPengumuman().then(({ data }) => {

        if(data.length > 0){
            const pengumumanData = data[data.length - 1];
        //    console.log(data);


            setCreatedAt(pengumumanData.created_at);
            setJudul(pengumumanData.judul);
            setGambar(pengumumanData.gambar);

          }else{

            setCreatedAt('');
            setJudul('');
            setGambar('');
          }
        })
    }, [])



    return (
        <div className="col-span-12 2xl:col-span-3">
            <div className="2xl:border-l -mb-10 pb-10">
                <div className="2xl:pl-6 grid grid-cols-12 gap-x-6 2xl:gap-x-0 gap-y-6">
                    <div className="col-span-12 md:col-span-6 xl:col-span-12 xl:col-start-1 xl:row-start-1 2xl:col-start-auto 2xl:row-start-auto mt-3">
                        <div className="intro-x flex items-center h-10">
                            <h2 className="text-lg font-medium truncate mr-auto">
                                Pengumuman
                            </h2>
                        </div>
                        <div className="mt-5 intro-x">
                            <div className="box zoom-in">
                                <div className="p-5">

                                    <div className="text-slate-600 dark:text-slate-500 text-center">

                                        <div className="h-40 2xl:h-56 image-fit rounded-md overflow-hidden before:block before:absolute before:w-full before:h-full before:top-0 before:left-0 before:z-10 before:bg-gradient-to-t before:from-black before:to-black/10">
                                            <img
                                                alt="Midone - HTML Admin Template"
                                                className="rounded-md"
                                                src={gambar}
                                            />
                                        </div>
                                    </div>
                                    <div className="text-slate-400 mt-1">{PostedAt(createdAt)}</div>
                                    <div className="text-base font-medium truncate">
                                        {judul}
                                    </div>
                                    <div className="font-medium flex mt-5">
                                        <Link to={"/pengumuman"}
                                            type="button"
                                            className="btn btn-secondary py-1 px-2"
                                        >
                                            Lihat Semua
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// slider
// <div className="mt-5 intro-x">
//     <div className="box zoom-in">
//         <TinySlider getRef={(el) => {
//             importantNotesRef.current = el;
//         }}
//         >
//             <div className="p-5">
//
//                 <div className="text-slate-600 dark:text-slate-500 text-center">
//
//                     <div className="h-40 2xl:h-56 image-fit rounded-md overflow-hidden before:block before:absolute before:w-full before:h-full before:top-0 before:left-0 before:z-10 before:bg-gradient-to-t before:from-black before:to-black/10">
//                         <img
//                             alt="Midone - HTML Admin Template"
//                             className="rounded-md"
//                             src={pengumuman.gambar}
//                         />
//                     </div>
//                 </div>
//                 <div className="text-slate-400 mt-1">{PostedAt(pengumuman.created_at)}</div>
//                 <div className="text-base font-medium truncate">
//                     {pengumuman.judul}
//                 </div>
//                 <div className="font-medium flex mt-5">
//                     <button
//                         type="button"
//                         className="btn btn-secondary py-1 px-2"
//                     >
//                         View All
//                     </button>
//                 </div>
//             </div>
//
//         </TinySlider>
//     </div>
// </div>
