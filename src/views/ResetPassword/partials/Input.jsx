import React, { useState,useRef } from "react";
import {Link, useNavigate} from "react-router-dom";
import PropTypes from "prop-types";
import {Alert, LoadingIcon, Lucide} from "@/base-components";
import { login } from "@/utils/api";
import ReCAPTCHA from "react-google-recaptcha";

export default function LoginInput({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const captchaRef = useRef(null);

    const SITE_KEY = '6Lc-M1AmAAAAAKHHIsCaHEB5FmPRsYOFAxgjYseG';
    const SECRET_KEY = '6Lc-M1AmAAAAAAPuB065Q2SzDP38zJcpZlyZmXd0';

    const onEmailChangeHandler = (event) => {
        setEmail(event.target.value);
    }

    const onPasswordChangeHandler = (event) => {
        setPassword(event.target.value);
    }

    const dismiss = () => {
        setAlert(false);
    }

    const onSubmitEventHandler = async (event) => {
        event.preventDefault();

        let tokencaptha = captchaRef.current.getValue();
        captchaRef.current.reset();

        setLoading(true);
        try {

        //if(tokencaptha){
            const { token, status } = await login({ email, password });
            onLogin(token);
            setLoading(false);
            setErrorMessage(status);
    //    }else{
    //     alert('Verify ReCAPTCHA');
    //    }

       console.log(status);
        }catch (error) {
            console.log(error);
        } finally {

            setLoading(false);
            setAlert(true);
            navigate("/");

        }

    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        let token = captchaRef.current.getValue();
        captchaRef.current.reset();


        if(token){

          let valid_token = await verifyToken(token);
          setValidToken(valid_token);

          if(valid_token[0].success === true){
            console.log("verified");
            setSuccessMsg("Hurray!! you have submitted the form")
          }else{
            console.log("not verified");
            setErrorMsg(" Sorry!! Verify you are not a bot")
          }

      }

    }


    return (
        <div className="h-screen xl:h-auto flex py-5 xl:py-0 my-10 xl:my-0">
            <div className="my-auto mx-auto xl:ml-20 bg-white dark:bg-darkmode-600 xl:bg-transparent px-5 sm:px-8 py-8 xl:p-0 rounded-md shadow-md xl:shadow-none w-full sm:w-3/4 lg:w-2/4 xl:w-auto">
                {alert && (<Alert className="alert-danger flex items-center mb-2">
                    <Lucide icon="AlertOctagon" className="w-6 h-6 mr-2" />{errorMessage}
                    <button type="button" className="btn-close text-white" aria-label="Close" onClick={dismiss}>
                        <Lucide icon="X" className="w-4 h-4" />
                    </button>
                </Alert>)}
                <h2 className="intro-x font-bold text-2xl xl:text-3xl text-center xl:text-left">
                    Sign In
                </h2>
                <div className="intro-x mt-2 text-slate-400 xl:hidden text-center">
                    A few more clicks to sign in to your account. Manage all your
                    e-commerce accounts in one place
                </div>
                <div className="intro-x mt-8">
                    <input
                        type="text"
                        className="intro-x login__input form-control py-3 px-4 block"
                        placeholder="Email"
                        onChange={onEmailChangeHandler}
                    />
                    <input
                        type="password"
                        className="intro-x login__input form-control py-3 px-4 block mt-4"
                        placeholder="Password"
                        onChange={onPasswordChangeHandler}
                    />

                    <br />

                    <ReCAPTCHA
                      className="recaptcha"
                      sitekey={SITE_KEY}
                      ref={captchaRef}
                    />
                </div>
                <div className="intro-x mt-5 xl:mt-8 text-center xl:text-left">
                    <button
                        className="btn btn-primary py-3 px-4 w-full xl:w-32 xl:mr-3 align-top"
                        onClick={onSubmitEventHandler}>
                        { loading &&  <LoadingIcon icon="oval" color="white" className="w-5 h-5 ml-2" /> }
                        {!loading && "Login"}
                    </button>
                    <Link to="/register">
                        <button className="btn btn-outline-secondary py-3 px-4 w-full xl:w-32 mt-3 xl:mt-0 align-top">
                            Register
                        </button>
                    </Link>
                </div>

                <div className="intro-x mt-10 xl:mt-10 text-slate-600 dark:text-slate-500 text-center xl:text-left">
                  <Link to="/lupa">  Lupa Password  </Link>
                </div>
                <div className="intro-x mt-10 xl:mt-24 text-slate-600 dark:text-slate-500 text-center xl:text-left">
                    Selamat datang di proggram mgm stikom bali
                </div>
            </div>
        </div>
    )

}

LoginInput.propTypes = {
    onLogin: PropTypes.func.isRequired,
}
