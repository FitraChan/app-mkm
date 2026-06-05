import { Link } from "react-router-dom";
import logoUrl from "@/assets/images/logostikom.png";
import PropTypes from "prop-types";
import Notification from "@/components/top-bar/partials/Notification";
import AccountMenu from "@/components/top-bar/partials/AccountMenu";
import Searching from "@/components/top-bar/partials/Searching";
import Navigasi from "@/components/top-bar/partials/Navigasi";

function Main(props) {
  return (
    <>
      <div
        className={`${props.className} top-bar-boxed h-[70px] md:h-[65px] z-[51] border-b border-white/[0.08] mt-12 md:mt-0 -mx-3 sm:-mx-8 md:-mx-0 px-3 md:border-b-0 relative md:fixed md:inset-x-0 md:top-0 sm:px-8 md:px-10 md:pt-10 md:bg-gradient-to-b md:from-slate-100 md:to-transparent dark:md:from-darkmode-700`}
      >
        <div className="h-full flex items-center">
          <Link
            to="/"
            className="logo -intro-x hidden md:flex xl:w-[180px] block"
          >
            <img
              alt="Enigma Tailwind HTML Admin Template"
              className="logo__image w-12"
              src={logoUrl}
            />
          </Link>
          <Navigasi title={props.title}/>
          <AccountMenu props={props} />
        </div>
      </div>
      {/* END: Top Bar */}
    </>
  );
}

Main.propTypes = {
  className: PropTypes.string,
};

Main.defaultProps = {
  className: "",
};

export default Main;
