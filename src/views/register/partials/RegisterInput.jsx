import React, {useState} from "react";
import {Link, useNavigate} from 'react-router-dom';
import { register} from "@/utils/api";
import {Alert, LoadingIcon, Lucide} from "@/base-components";

export default function RegisterInput() {
    const [nama_lengkap, setNameLengkap] = useState('');
    const [nim, setNim] = useState('');
    const [email, setEmail] = useState('');
    const [noWa, setNoWa] = useState('');
  
    const [password, setPassword] = useState('');
    const [password_confirmation, setPasswordConfirmation] = useState('');
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const onNimChangeHandler = (event) => {
        setNim(event.target.value);
    }

    const onWaChangeHandler = (event) => {
        setNoWa(event.target.value);
    }

   
    const onNamaLengkapChangeHandler = (event) => {
        setNameLengkap(event.target.value);
    }
    const onEmailChangeHandler = (event) => {
        setEmail(event.target.value);
    }

    const onPasswordChangeHandler = (event) => {
        setPassword(event.target.value);
    }

    const onPasswordConfirmationChangeHandler = (event) => {
        setPasswordConfirmation(event.target.value);
    }

    const dismiss = () => {
        setAlert(false);
    }

    const onSubmitEventHandler = async (event) => {
        event.preventDefault();
        setLoading(true);

       try {
           const { response, status} = await register({
               "name":nama_lengkap,
               "email": email,
               "nim": nim,
               "password": password,
               "password_confirmation":password_confirmation,
               "no_hp": noWa,
            
           });
           setLoading(false);


           if (response === false) {
               navigate("/login");
           }
       }catch (error) {
           const { name, email, password } = error;
           setErrorMessage(error.message)
       } finally {
           setLoading(false);
           setAlert(true);
       }
    }

    return (
        <div className="h-screen xl:h-auto flex py-5 xl:py-0 my-10 xl:my-0">

            <div className="my-auto mx-auto xl:ml-20 bg-white dark:bg-darkmode-600 xl:bg-transparent px-5 sm:px-8 py-8 xl:p-0 rounded-md shadow-md xl:shadow-none w-full sm:w-3/4 lg:w-2/4 xl:w-auto">
                {alert && (<Alert className="alert-danger flex items-center mb-2">
                    <Lucide icon="AlertOctagon" className="w-6 h-6 mr-2" />{errorMessage}
                    <button type="button" className="btn-close" aria-label="Close" onClick={dismiss}>
                        <Lucide icon="X" className="w-4 h-4" />
                    </button>
                </Alert>)}
                <h2 className="intro-x font-bold text-2xl xl:text-3xl text-center xl:text-left">
                    Sign Up
                </h2>

                <div className="intro-x mt-8">
                    <input
                        type="text"
                        className="intro-x login__input form-control py-3 px-4 block"
                        placeholder="Nama Lengkap"
                        onChange={onNamaLengkapChangeHandler}
                    />

                    <input
                        type="text"
                        className="intro-x login__input form-control py-3 px-4 block mt-4"
                        placeholder="Nomer id Mahasiswa/Dosen/NIK/NIDN"
                        onChange={onNimChangeHandler}
                    />
                    <input
                        type="text"
                        className="intro-x login__input form-control py-3 px-4 block mt-4"
                        placeholder="Email"
                        onChange={onEmailChangeHandler}
                    />
                    <input
                        type="text"
                        className="intro-x login__input form-control py-3 px-4 block mt-4"
                        placeholder="Nomer whatshapp"
                        onChange={onWaChangeHandler}
                    />
                    
                    <input
                        type="password"
                        className="intro-x login__input form-control py-3 px-4 block mt-4"
                        placeholder="Password"
                        onChange={onPasswordChangeHandler}
                    />
                    <input
                        type="password"
                        className="intro-x login__input form-control py-3 px-4 block mt-4"
                        placeholder="Konfirmasi Password"
                        onChange={onPasswordConfirmationChangeHandler}
                    />
                </div>

                <div className="intro-x mt-5 xl:mt-8 text-center xl:text-left">
                    <button className="btn btn-primary py-3 px-4 w-full xl:w-32 xl:mr-3 align-top"
                        onClick={onSubmitEventHandler}>
                        { loading &&  <LoadingIcon icon="oval" color="white" className="w-5 h-5 ml-2" /> }
                        {!loading && "Register"}
                    </button>
                    <Link to="/login">
                        <button className="btn btn-outline-secondary py-3 px-4 w-full xl:w-32 mt-3 xl:mt-0 align-top">
                            Ke Page Login
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
