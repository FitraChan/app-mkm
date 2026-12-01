import {BrowserRouter} from "react-router-dom";
import { RecoilRoot } from "recoil";
import { Routes, Route } from "react-router-dom";
import React, { useState } from "react";
import SideMenu from '../src/layouts/side-menu/Main';
import Login from '../src/views/login/Main';
import Register from '../src/views/register/Main';
import LupaPassword from '../src/views/LupaPassword/Main';
import {getUserLogged, putAccessToken} from "@/utils/api";
import DaftarMahasiswa from '../src/views/DaftarMahasiswa/Main';
import DaftarCama from '../src/views/DaftarCama/Main';
import DaftarMember from '../src/views/DaftarMember/Main';
import DaftarAplikan from '../src/views/DaftarAplikan/Main';
import Profile from '../src/views/update-profile/Main';
import BonusDaftar from '../src/views/BonusPendaftaran/Main';
import DetailMember from '../src/views/DetailMemberHasilRekrut/Main';
import ErrorPage from '../src/views/error-page/Main';
import SimpleMenu from '../src/layouts/simple-menu/Main';
import Bonus from '../src/views/BonusMember/Main';
import DaftarGelombangAdmin from "@/views/BonusGelombang/Main";
import Pengumuman from "./views/pengumuman/Main"
import Download from "./views/Download/Main"
import PengumumanAdmin from "./views/pengumumanadmin/Main";
import DashboardAdmin from './views/dashboard/Main';
import DashboardMember from "./views/dashboard-overview-2/Main";
import DaftarAdmin from '../src/views/DaftarAdmin/Main';

import ResetPasswordPage from '../src/views/LupaPassword/ResetPasswordPage';


import Coba from '../src/views/Coba/Main';

import HasilRekrut from '../src/views/HasilRekrut/Main';

import { useNavigate } from 'react-router';

export default function App() {
    const [authedUser, setAuthedUser] = useState(null);
    const [initializing, setInitializing] = useState(true);
    const [title, setTitle] = useState('dashboard');

    useState(() => {
        getUserLogged().then(({ data }) => {
            setAuthedUser(data);
            setInitializing(false);
        });
    }, []);

    function titleChange(data) {
        setTitle(data);
    }

    async function onLoginSuccess(accessToken) {
        putAccessToken(accessToken);
        const { data } = await getUserLogged();

        console.log('dataUser',data);
        

        setAuthedUser(data);

    }

    async function onAfterUpdateProfile(data) {
        setAuthedUser(data);
    }

    function onLogout() {
        putAccessToken('');
        setAuthedUser(null);
        // let navigate = useNavigate();
        // navigate("https://mgm.stikom-bali.ac.id/");
    }


  console.log('auth',authedUser);


    if(authedUser === null) {
        return (
            <RecoilRoot>
                <BrowserRouter>
                    <Routes>
                        <Route path="/*" element={<Login loginSuccess={onLoginSuccess}/>} />
                        <Route path="/register" element={<Register registerSuccess={onLoginSuccess}/>} />
                        <Route path="/lupa" element={<LupaPassword registerSuccess={onLoginSuccess}/>} />


                        <Route path="/reset-password" element={<ResetPasswordPage />} />

                    </Routes>
                </BrowserRouter>
            </RecoilRoot>
        )
    }

    if (authedUser.id_level == 99) {
        return (
            <RecoilRoot>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<SimpleMenu onLogout={onLogout} profile={authedUser} title={title}/>}>
                            <Route path="/" element={<DashboardAdmin setTitle={setTitle}/>} />
                              <Route path="/daftar-member" element={<DaftarMember setTitle={titleChange} /> } />
                              <Route path="/daftar-cama" element={<DaftarCama setTitle={titleChange} /> } />
                              <Route path="/daftar-aplikan" element={<DaftarAplikan setTitle={titleChange} /> } />
                              <Route path="/detail/:id/:nama/:program/:idTahun" element={<DetailMember setTitle={setTitle} /> } />
                              <Route path="/bonus-gelombang" element={<DaftarGelombangAdmin setTitle={setTitle} />} />
                              <Route path="/bonus-daftar" element={<BonusDaftar setTitle={titleChange} /> } />
                              <Route path="/pengumuman/admin" element={<PengumumanAdmin setTitle={titleChange} />} />
                              <Route path="/profile" element={<Profile setTitle={titleChange}  profile={authedUser} /> }  />
                              <Route path="/rekrut-member" element={<HasilRekrut setTitle={titleChange} />} />
                              <Route path="/daftar-admin" element={<DaftarAdmin setTitle={titleChange} /> } />

                        </Route>
                        <Route path="/*" element={<ErrorPage />} />
                    </Routes>
                </BrowserRouter>
            </RecoilRoot>
        )
    }

  if (authedUser.message != 'Unauthenticated'){
    return (
        <RecoilRoot>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<SideMenu onLogout={onLogout} profile={authedUser} title={title}/>}>
                        <Route path="/" element={<DashboardMember setTitle={titleChange} profile={authedUser}/>} />
                        <Route path="/hasil-rekrut" element={<DaftarMahasiswa setTitle={titleChange} /> } />
                        <Route path="/profile" element={<Profile setTitle={titleChange} profile={authedUser}/> }  />
                        <Route path="/bonus" element={<Bonus profile={authedUser} setTitle={setTitle} />} />
                        <Route path="/pengumuman" element={<Pengumuman setTitle={titleChange}/> }/>
                        <Route path="/download" element={<Download setTitle={titleChange}/> }/>
                        <Route path="/*" element={<ErrorPage />} />
                    </Route>
                    <Route path="/*" element={<ErrorPage />} />
                </Routes>
            </BrowserRouter>
        </RecoilRoot>
    )
  }
}

// tanggal berapa bayar

// aplikan cama mahasiswa
// jumlah total member
// 3 member dengan jumlah aplikan terbanyak
// 3 member dengan fee terbanyak
// total fee yang sudah didapet

// cara mengambil user terbanyak
// 1. ambil seluruh member, lalu cari user dengan aplikan terbanyak lalu tampilkan user 1 sampai 3
