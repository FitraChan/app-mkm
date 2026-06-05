import React, { useState,useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import dom from "@left4code/tw-starter/dist/js/dom";
import DarkModeSwitcher from "@/components/dark-mode-switcher/Main";
import LupaInfo from "@/views/LupaPassword/partials/LupaInfo";
import InputPass from "@/views/LupaPassword/InputPass";





import axios from 'axios';

function ResetPasswordPage() {

  useEffect(() => {
    dom("body").removeClass("main").removeClass("error-page").addClass("login");
  }, []);
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});



  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setErrors({});

    try {
      const response = await axios.post('https://pembayaran.stikom-bali.ac.id/api/reset-password', {
        token,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });

      setStatus('Berhasil reset password! Silakan login kembali.');
    } catch (error) {
      if (error.response) {
        setErrors(error.response.data.errors || {});
        setStatus(error.response.data.message || 'Terjadi kesalahan');
      } else {
        setStatus('Terjadi kesalahan koneksi');
      }
    }
  };

  return (

    <>
      <div>

        <div className="container sm:px-10">
          <div className="block xl:grid grid-cols-2 gap-4">
            <LupaInfo/>
            <InputPass/>




          </div>
        </div>
      </div>
    </>

  );
};

export default ResetPasswordPage;
