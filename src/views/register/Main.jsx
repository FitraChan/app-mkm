import DarkModeSwitcher from "@/components/dark-mode-switcher/Main";
import dom from "@left4code/tw-starter/dist/js/dom";
import { useEffect } from "react";
import RegisterInfo from "@/views/register/partials/RegisterInfo";
import RegisterInput from "@/views/register/partials/RegisterInput";

function Main({ registerSuccess }) {

  useEffect(() => {
    dom("body").removeClass("main").removeClass("error-page").addClass("login");
  }, []);


  async function onRegister(token) {
    registerSuccess(token);
  }

  return (
    <>
      <div>
        <DarkModeSwitcher />
        <div className="container sm:px-10">
          <div className="block xl:grid grid-cols-2 gap-4">
            <RegisterInfo/>
            <RegisterInput  onRegister={onRegister}/>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
