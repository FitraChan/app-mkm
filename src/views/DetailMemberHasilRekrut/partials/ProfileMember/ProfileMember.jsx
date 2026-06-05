import React, { useState } from "react";
import { Alert, LoadingIcon, Lucide, Tippy } from "@/base-components";
import {updatePasswordLewatAdmin} from "@/utils/api";


//import {Alert, LoadingIcon, Lucide} from "@/base-components";

import formatRupiah from "@/utils/FormatRupiah";


export default function ProfileMember({ profile, bonus, rekrut }) {
    const bonusData = bonus === undefined ? "" : bonus.toString();
    const [loading, setLoading] = useState(false);
    const [responseMessage, setResponseMessage] = useState('');
    const [alert, setAlert] = useState(false);
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
        const [status, setStatus] = useState('');
    

    function dismiss() {
        setAlert(false);
    }

  //  console.log('profil', profile);
    

const onSubmitEventHandler = async event => {
        event.preventDefault();
        setLoading(true);

        try {
            const { message, status } = await updatePasswordLewatAdmin({
                "password": password,
                "password_confirmation": passwordConfirm,
                "id": profile.id,
            });

            setStatus("success");
           setResponseMessage(message);
        }catch (error) {
           setResponseMessage(error.message);
        }finally {
            setLoading(false);
            setAlert(true);
        }
    }

    return (
        <>

            <div className="col-span-12 lg:col-span-4 2xl:col-span-3">
                <div className="box p-5 rounded-md mt-5">
                    <div className="flex items-center">
                        <Lucide
                            icon="Image"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Foto
                        <div className="ml-auto">
                            <div className="flex items-center">
                                <div className="w-10 h-10 image-fit zoom-in">
                                    <Tippy
                                        tag="img"
                                        alt="Midone - HTML Admin Template"
                                        className="rounded-lg border-2 border-white shadow-md tooltip"
                                        src={profile.foto}

                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="box p-5 rounded-md mt-5">
                    <div className="flex items-center border-b border-slate-200/60 dark:border-darkmode-400 pb-5 mb-5">
                        <div className="font-medium text-base truncate">
                            Detail Member
                        </div>
                    </div>
                    <div className="flex items-center">
                        <Lucide
                            icon="User"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Name
                        <div className="ml-auto">{profile.name}</div>
                    </div>

                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="Mail"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Email
                        <div className="ml-auto">{profile.email}</div>
                    </div>
                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="Map"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Kecamatan
                        <div className="ml-auto">{profile.kecamatan === null ? "" : profile.kecamatan}</div>
                    </div>
                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="MapPin"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Alamat
                        <div className="ml-auto">{profile.kota}</div>
                    </div>
                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="DivideSquare"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        NIM/NIDN/ID
                        <div className="ml-auto">{profile.nim}</div>
                    </div>
                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="CreditCard"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Nama Bank
                        <div className="ml-auto">{profile.nama_bank}</div>
                    </div>
                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="Book"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Nomer Rekening
                        <div className="ml-auto">{profile.no_rekening}</div>
                    </div>
                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="Phone"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Nomer HP
                        <div className="ml-auto">{profile.no_hp}</div>
                    </div>

                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="Phone"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Jumlah Aplikan
                        <div className="ml-auto">{rekrut.jumlah_aplikan} Aplikan </div>
                    </div>

                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="Phone"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Jumlah Cama
                        <div className="ml-auto">{rekrut.jumlah_cama} Cama</div>
                    </div>

                    <div className="flex items-center mt-3">
                        <Lucide
                            icon="Phone"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Jumlah Mahasiswa
                        <div className="ml-auto">{rekrut.jml_mahasiswa} Mahasiswa</div>
                    </div>
                </div>


                <div className="box p-5 rounded-md mt-5">
                    <div className="flex items-center border-b border-slate-200/60 dark:border-darkmode-400 pb-5 mb-5">
                        <div className="font-medium text-base truncate">
                            Bonus
                        </div>
                    </div>
                    <div className="flex items-center">
                        <Lucide
                            icon="Wallet"
                            className="w-4 h-4 text-slate-500 mr-2"
                        />
                        Total Bonus
                        <div className="ml-auto">{formatRupiah(bonusData, "Rp")}</div>
                    </div>
                </div>

                <div className="box p-5 rounded-md mt-5">
                    <div className="flex items-center border-b border-slate-200/60 dark:border-darkmode-400 pb-5 mb-5">
                        <div className="font-medium text-base truncate">
                            Set Password
                        </div>
                    </div>
                    <div className="flex items-center">
                        {alert && (<Alert className={`${status === 'success' ? 'alert-success' : 'alert-danger'} text-white flex items-center mb-2`}>
                            <Lucide icon="AlertOctagon" className="w-6 h-6 mr-2" />{responseMessage}
                            <button type="button" className="btn-close text-white" aria-label="Close" onClick={dismiss}>
                                <Lucide icon="X" className="w-4 h-4" />
                            </button>
                        </Alert>)}
                       
                    </div>

                    
                    <div className="p-5">
                        <div className="grid grid-cols-12 gap-x-5">
                            <div className="col-span-12 xl:col-span-9">
                                <div className="mt-3">
                                    <label
                                        htmlFor="update-profile-form-9"
                                        className="form-label"
                                    >
                                        Password
                                    </label>
                                    <input
                                        id="update-profile-form-9"
                                        type="text"
                                        className="form-control"
                                        placeholder="password.."
                                        onChange={(event) => setPassword(event.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-12 gap-x-5">
                            <div className="col-span-12 xl:col-span-9">
                                <div className="mt-3">
                                    <label
                                        htmlFor="update-profile-form-9"
                                        className="form-label"
                                    >
                                        Konfirmasi Password
                                    </label>
                                    <input
                                        id="update-profile-form-9"
                                        type="text"
                                        className="form-control"
                                        placeholder="konfirmasi password"
                                        onChange={(event) => { setPasswordConfirm(event.target.value) }}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end mt-4">
                            <button type="button" className="btn btn-primary w-20 mr-auto" onClick={onSubmitEventHandler}>
                                {loading && (
                                    <LoadingIcon icon="oval" color="white" className="h-3 mb-1 mt-1" />)}
                                {!loading && "Ubah"}
                            </button>
                        </div>
                    </div>
                </div>


            </div>
        </>
    )
}
