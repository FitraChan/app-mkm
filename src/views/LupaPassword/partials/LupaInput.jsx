import React, {useState} from "react";
import {Link, useNavigate} from 'react-router-dom';
import {forgotPassword, resetPassword} from "@/utils/api";
import {Alert, LoadingIcon, Lucide} from "@/base-components";
import axios from "axios";

export default function LupaInput() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const [token, setToken] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');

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

    const handleForgotPassword = async () => {
      event.preventDefault();
      setLoading(true);


         const {response,status} = await forgotPassword({
             "email": email,

         });
         setLoading(false);



         console.log(response.status);
         if(response.status == 404){
           setAlert(true);
            setErrorMessage(response.message)
         }

         if(response.status == 200){


           setAlert(false);

         }


         setToken(response.token);


    }
    const BASE_URL = 'https://pembayaran.stikom-bali.ac.id/api';

  const handleSubmit = async () => {
   event.preventDefault();
   try {
     axios.post('https://pembayaran.stikom-bali.ac.id/api/forgot-password', {
                email: email,
              }, {
                headers: {
                  'Accept': 'application/json',
                  'Content-Type': 'application/json',
                }
              })
              .then(res => console.log(res.data))
              .catch(err => console.error(err));
     setMessage("Cek email kamu untuk reset password.");
   } catch (error) {
     setMessage("Gagal mengirim reset email.");
   }
 };

    const handleResetPassword = async (event) => {
        event.preventDefault();
        setLoading(true);
      //  console.log(mauk);

       try {


           const { response, status} = await resetPassword({
               "email": email,
               "token": token,
               "password": password,

           });
           setLoading(false);

       }catch (error) {
         console.log(error.message);
           const {  email } = error;
           setErrorMessage(error.message)
       } finally {
           setLoading(false);
           setAlert(true);
            navigate("/login");
       }
    }

    return (
        <div className="h-screen xl:h-auto flex py-5 xl:py-0 my-10 xl:my-0">

            <div className="my-auto mx-auto xl:ml-20 bg-white dark:bg-darkmode-600 xl:bg-transparent px-5 sm:px-8 py-8 xl:p-0 rounded-md shadow-md xl:shadow-none w-full sm:w-3/4 lg:w-2/4 xl:w-auto">
                {alert && (<Alert className="alert-primary flex items-center mb-2">
                    <Lucide icon="AlertOctagon" className="w-6 h-6 mr-2" />{errorMessage}
                    <button type="button" className="btn-close" aria-label="Close" onClick={dismiss}>
                        <Lucide icon="X" className="w-4 h-4" />
                    </button>
                </Alert>)}
                <h2 className="intro-x font-bold text-2xl xl:text-3xl text-center xl:text-left">

                  Email
                </h2>

                <div className="intro-x mt-8">

                    <input
                        type="text"
                        className="intro-x login__input form-control py-3 px-4 block mt-4"
                        placeholder="Email"
                        onChange={onEmailChangeHandler}
                    />
                    <div className="intro-x mt-5 xl:mt-8 text-center xl:text-left">
                        <button onClick={handleSubmit} className="btn btn-primary py-3 px-4 w-full xl:w-32 xl:mr-3 align-top">Reset</button>
                    </div>

                    <p> {message} </p>



                </div>

                <div className="intro-x mt-5 xl:mt-8 text-center xl:text-left">


                </div>
            </div>
        </div>
    )
}
