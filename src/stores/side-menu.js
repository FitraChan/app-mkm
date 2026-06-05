import { atom } from "recoil";

const sideMenu = atom({
  key: "sideMenu",
  default: {
    menu: [
      {
        icon: "Home",
        title: "Dashboard",
        pathname: '/'
      },
      {
        icon: "Trello",
        pathname: "/hasil-rekrut",
        title: "Hasil Rekrut"
      },
      {
        icon: "User",
        pathname: "/profile",
        title: "Profile"
      },
      {
        icon: "Layers",
        pathname: "/bonus",
        title: "Bonus"
      },
      {
        icon: "Trello",
        pathname: "/pengumuman",
        title: "Pengumuman"
      },

      {
        icon: "Layers",
        pathname: "/download",
        title: "Download Panduan"
      },


    ]
  }
});

export { sideMenu };
