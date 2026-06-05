import React, {useEffect, useState} from "react";
import {Dropdown, DropdownContent, DropdownMenu, DropdownToggle, Lucide} from "@/base-components";
import classnames from "classnames";

import {Link} from "react-router-dom";
import postedAt from "@/utils/PostedAt";

export default function Notification() {
    const [dataTbBayar, setDataTbBayar] = useState([]);
    const [clearNotfi, setCleanNotif] = useState(false);



    function onCleanNotifAnTbBayar(event) {
        setCleanNotif(false);
        setDataTbBayar([]);
    }

    return (
        <Dropdown className="intro-x mr-4 sm:mr-6">
            <DropdownToggle
                tag="div"
                role="button"
                className={`notification ${clearNotfi === false ? "": "notification--bullet"} cursor-pointer`}
            >
                <Lucide
                    icon="Bell"
                    className="notification__icon dark:text-slate-500"
                />
            </DropdownToggle>
            <DropdownMenu className="notification-content pt-2">
                <DropdownContent tag="div" className="notification-content__box">
                    <div className="notification-content__title">Notifications</div>
                    {
                        dataTbBayar.length >= 1 ? (
                            dataTbBayar.map((data, index) => (
                                <div
                                    key={index}
                                    className={classnames({
                                        "cursor-pointer relative flex items-center": true,
                                        "mt-5": index,
                                    })}
                                >
                                    <div  className="w-12 h-12 flex-none image-fit mr-1">
                                        <img
                                            alt="Midone Tailwind HTML Admin Template"
                                            className="rounded-full"
                                            src={`http://127.0.0.1:8000/storage/${data.siswa}`}
                                        />
                                        <div className="w-3 h-3 bg-success absolute right-0 bottom-0 rounded-full border-2 border-white dark:border-darkmode-600"></div>
                                    </div>
                                    <div className="ml-2 overflow-hidden">
                                        <div className="flex items-center">
                                            <Link to={`/editPendaftaran/buktibayar/${data.idSiswa}`} className="font-medium truncate mr-5">
                                                {data.namaSiswa}
                                            </Link>
                                            <div className="text-xs text-slate-400 ml-auto whitespace-nowrap">
                                                {postedAt(data.tgl_upload)}
                                            </div>
                                        </div>
                                        <div className="w-full truncate text-slate-500 mt-0.5">
                                            {data.keterangan}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ): (<p>kosong</p>)
                    }
                    <div className="border-t border-slate-200/60 dark:border-darkmode-400 flex mt-5">

                        <button
                            type="button"
                            className="btn btn-outline-secondary py-1 px-2 ml-auto mt-5"
                            onClick={onCleanNotifAnTbBayar}
                        >
                            hapus semua notifikasi
                        </button>
                    </div>
                </DropdownContent>
            </DropdownMenu>
        </Dropdown>
    )
}
