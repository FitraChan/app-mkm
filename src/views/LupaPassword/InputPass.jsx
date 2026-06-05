import React, { useState,useEffect } from 'react';
import { useSearchParams,useNavigate,Link } from 'react-router-dom';
import axios from "axios";

export default function InputPass() {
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
      navigate("/login");

    } catch (error) {
      if (error.response) {
        setErrors(error.response.data.errors || {});
        setStatus(error.response.data.message || 'Terjadi kesalahan');
      } else {
        setStatus('Berhasil reset password! Silakan login kembali.');
        navigate("/login");

      }
    }
  };

    return (
        <div className="h-screen xl:h-auto flex py-5 xl:py-0 my-10 xl:my-0">

            <div className="my-auto mx-auto xl:ml-20 bg-white dark:bg-darkmode-600 xl:bg-transparent px-5 sm:px-8 py-8 xl:p-0 rounded-md shadow-md xl:shadow-none w-full sm:w-3/4 lg:w-2/4 xl:w-auto">


            <h2>Reset Password</h2>

             {status && <p style={{ color: 'red' }}>{status}</p>}

            <form onSubmit={handleSubmit}>
              <div>

                <input
                    type="text"
                    className="intro-x login__input form-control py-3 px-4 block mt-4"
                    placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                {errors.email && <p style={{ color: 'red' }}>{errors.email[0]}</p>}
              </div>

              <div>

                <input
                  type="password"
                  className="intro-x login__input form-control py-3 px-4 block mt-4"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {errors.password && <p style={{ color: 'red' }}>{errors.password[0]}</p>}
              </div>

              <div>

                <input
                type="password"
                className="intro-x login__input form-control py-3 px-4 block mt-4"
                placeholder="Konfirmasi Password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  required
                />
              </div>

              <button type="submit"   className="btn btn-primary py-3 px-4 w-full xl:w-32 xl:mr-3 align-top" style={{ marginTop: '1rem' }}>Reset Password</button>

              <div className="btn btn-primary py-3 px-4 w-full xl:w-32 xl:mr-3 align-top" style={{ marginTop: '1rem' }}>
                <Link to="/login">  Login  </Link>
              </div>


              <br />
              <p></p>
            </form>



            </div>
        </div>
    )
}
