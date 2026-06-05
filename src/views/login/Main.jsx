import DarkModeSwitcher from "@/components/dark-mode-switcher/Main";
import dom from "@left4code/tw-starter/dist/js/dom";
import { useEffect } from "react";
import LoginInfo from "@/views/login/partials/LoginInfo";
import LoginInput from "@/views/login/partials/LoginInput";
import PropTypes from "prop-types";

function Main({ loginSuccess }) {

  useEffect(() => {
    dom("body").removeClass("main").removeClass("error-page").addClass("login");
  }, []);

  async function onLogin(token) {
    loginSuccess(token);
  }

  return (
    <>
      <div>
        <DarkModeSwitcher />
        <div className="container sm:px-10">
          <div className="block xl:grid grid-cols-2 gap-4">
            <LoginInfo />
            <LoginInput onLogin={onLogin} />
          </div>
        </div>
      </div>
    </>
  );
}

Main.propTypes = {
  loginSuccess: PropTypes.func.isRequired
}

export default Main;
