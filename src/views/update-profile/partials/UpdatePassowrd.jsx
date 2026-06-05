import React, {useState} from "react";
import {Alert, LoadingIcon, Lucide,Tippy} from "@/base-components";
import {updatePasswordAdmin} from "@/utils/api";

export default function UpdatePassword() {
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState(false);
    const [status, setStatus] = useState('');
    const [responseMessage, setResponseMessage] = useState('');

    function dismiss() {
        setAlert(false);
    }

    const onSubmitEventHandler = async event => {
        event.preventDefault();
        setLoading(true);

        try {
            const { message, status } = await updatePasswordAdmin({
                "password": password,
                "password_confirmation": passwordConfirm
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
        <div className="intro-y box mt-5">
            {alert && (<Alert className={`${status === 'success' ? 'alert-success' : 'alert-danger'} text-white flex items-center mb-2`}>
                <Lucide icon="AlertOctagon" className="w-6 h-6 mr-2" />{responseMessage}
                <button type="button" className="btn-close text-white" aria-label="Close" onClick={dismiss}>
                    <Lucide icon="X" className="w-4 h-4" />
                </button>
            </Alert>)}
            <div className="flex items-center p-5 border-b border-slate-200/60 dark:border-darkmode-400">
                <h2 className="font-medium text-base mr-auto">
                    Ubah Password
                </h2>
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
                                onChange={(event) => {setPasswordConfirm(event.target.value)}}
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
    )
}