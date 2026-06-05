import FotoProfile from "@/views/update-profile/partials/FotoProfile";
import FormUpdateProfile from "@/views/update-profile/partials/FormUpdateProfile";
import UpdatePassword from "@/views/update-profile/partials/UpdatePassowrd";
import DetailProfile from "@/views/update-profile/partials/DetailProfile";
import React, {useEffect, useState} from "react";

import {getUserLogged} from "@/utils/api";

import {Alert, Lucide} from "@/base-components";
import { set } from "lodash";

function Main({ profile, onAfterUpdateProfile, setTitle }) {
    setTitle('Profile');

        const [profil, setProfil] = useState([]);
    


useEffect(() => {
        getUserLogged().then(({ data }) => {

          
              setProfil(data);
        });
    }, []);


  return (
    <>

      <div className="intro-y flex items-center mt-8">
        <h2 className="text-lg font-medium mr-auto">Profile Admin</h2>
      </div>
      <div className="grid grid-cols-12 gap-6">

          <DetailProfile foto={profil.foto}
                         namaLengkap={profil.name}
                         email={profil.email}
          />
        <div className="col-span-12 lg:col-span-8 2xl:col-span-9">
          <div className="intro-y box lg:mt-5">
            <div className="flex items-center p-5 border-b border-slate-200/60 dark:border-darkmode-400">
              <h2 className="font-medium text-base mr-auto">
                Profile
              </h2>

            </div>
            <div className="p-5">
              <div className="flex flex-col-reverse xl:flex-row flex-col">
                <FormUpdateProfile profile={profil} onUpdateProfile={onAfterUpdateProfile}/>
                <FotoProfile foto={profil.foto} onAfterUpdateFoto={onAfterUpdateProfile}/>
              </div>
            </div>
          </div>
            <UpdatePassword />
        </div>
      </div>


    </>
  );
}

export default Main;
