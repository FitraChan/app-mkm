import React, { useRef, useState, useEffect } from "react";
import { LoadingIcon, Lucide, Notification, TomSelect } from "@/base-components";
import { getUserLogged, putProfile } from "@/utils/api";

export default function FormUpdateProfile({ profile, onUpdateProfile }) {
    const [namaLengkap, setNamaLengkap] = useState("");
    const [nomerTelp, setNomerTelp] = useState("");
    const [kota, setKota] = useState("");
    const [namaBank, setNamaBank] = useState("");
    const [nim, setNim] = useState("");
    const [noRekening, setNoRekening] = useState("");
    const [loading, setLoading] = useState(false);
    const successNotificationProfile = useRef();
    const [message, setMessage] = useState('');
   // console.log('profile', profile);


    useEffect(() => {
        if (profile) {
            console.log("Profile loaded:", profile);

            setNamaLengkap(profile.name || "");
            setNomerTelp(profile.no_hp || "");
            setKota(profile.kota || "");
            setNamaBank(profile.namaBank || "");
            setNim(profile.nim || "");
            setNoRekening(profile.noRekening || "");
        }
    }, [profile]);

    const onSubmitEventHandler = async (event) => {
        event.preventDefault();
        setLoading(true);

        try {
            const { message } = await putProfile(
                {
                    "name": namaLengkap,
                    "no_hp": nomerTelp,
                    "no_rekening": noRekening,
                    "nama_bank": namaBank,
                    "kota": kota,
                    "nim": nim
                }
            );

            const { data } = await getUserLogged();
            onUpdateProfile(data);
            setMessage(message);
        } catch (error) {
            //alert(error.message);
        } finally {
            setLoading(false);
            successNotificationProfile.current.showToast();
        }

    }

    return (
        <>
            <div className="flex-1 mt-6 xl:mt-0">
                <div className="grid grid-cols-12 gap-x-5">
                    <div className="col-span-12 2xl:col-span-6">
                        <div>
                            <label
                                htmlFor="update-profile-form-1"
                                className="form-label"
                            >
                                Nama Lengkap
                            </label>
                            <input
                                id="update-profile-form-1"
                                type="text"
                                className="form-control"
                                placeholder="Input text"
                                value={namaLengkap}
                                onChange={(event) => { setNamaLengkap(event.target.value) }}
                            />
                        </div>

                        <div className="mt-5 2xl:mt-">
                            <label
                                htmlFor="update-profile-form-3"
                                className="form-label"
                            >
                                Nama bank
                            </label>
                            <input
                                type="text"
                                id="update-profile-form-1"
                                className="form-control"
                                value={namaBank}
                                placeholder="Input text"
                                onChange={(event) => { setNamaBank(event.target.value) }}
                            />
                        </div>

                    </div>
                    <div className="col-span-12 2xl:col-span-6">
                        <div>
                            <label
                                htmlFor="update-profile-form-1"
                                className="form-label"
                            >
                                Nomer hp
                            </label>
                            <input
                                id="update-profile-form-1"
                                type="text"
                                className="form-control"
                                placeholder="Input text"
                                value={nomerTelp}
                                onChange={(event) => { setNomerTelp(event.target.value) }}
                            />
                        </div>

                        <div className="mt-5 2xl:mt-0">
                            <label
                                htmlFor="update-profile-form-3"
                                className="form-label mt-5"
                            >
                                Nomer rekening
                            </label>
                            <input
                                type="text"
                                id="update-profile-form-1"
                                className="form-control"
                                placeholder="Input text"
                                value={noRekening}
                                onChange={(event) => { setNoRekening(event.target.value) }}
                            />
                        </div>

                    </div>
                    <div className="col-span-12 2xl:col-span-12">
                        <div className="mt-5">
                            <label
                                htmlFor="update-profile-form-1"
                                className="form-label"
                            >
                                Nomer ID mahasiswa/dosen
                            </label>
                            <input
                                type="text"
                                id="update-profile-form-1"
                                className="form-control"
                                placeholder="Input text"
                                value={nim === null ? "null" : nim}
                                onChange={(event) => setNim(event.target.value)}
                            />
                        </div>




                    </div>
                    <div className="col-span-12 2xl:col-span-12">
                        <div className="mt-5">
                            <label
                                htmlFor="update-profile-form-1"
                                className="form-label"
                            >
                                Alamat Lengkap
                            </label>
                            <textarea
                                id="update-profile-form-1"
                                className="form-control"
                                placeholder="Input text"
                                value={kota}
                                onChange={(event) => { setKota(event.target.value) }}
                            />
                        </div>
                    </div>
                </div>
                <button type="button" className="btn btn-primary w-30 mt-3"
                    onClick={onSubmitEventHandler}>
                    {loading && (
                        <LoadingIcon icon="oval" color="white" className="h-3 mb-1 mt-1" />)}
                    {!loading && "Ubah Profile"}
                </button>
            </div>

            <Notification getRef={(el) => { successNotificationProfile.current = el; }} className="flex">
                <Lucide icon="CheckCircle" className="text-success" />
                <div className="ml-4 mr-4">
                    <div className="font-medium">Sukses Merubah data</div>
                    <div className="text-slate-500 mt-1">
                        {message}
                    </div>
                </div>
            </Notification>
        </>
    )
}
