import DarkModeSwitcher from "@/components/dark-mode-switcher/Main";
import dom from "@left4code/tw-starter/dist/js/dom";
import { useEffect } from "react";
import LupaInfo from "@/views/LupaPassword/partials/LupaInfo";
import LupaInput from "@/views/LupaPassword/partials/LupaInput";

function Main({ registerSuccess }) {

  useEffect(() => {
    dom("body").removeClass("main").removeClass("error-page").addClass("login");
  }, []);


  async function onLupa(token) {
    registerSuccess(token);
  }

  return (
    <>
      <div>
        <DarkModeSwitcher />
        <div className="container sm:px-10">
          <div className="block xl:grid grid-cols-2 gap-4">
            <LupaInfo/>
            <LupaInput  onLupa={onLupa}/>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
