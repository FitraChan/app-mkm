import { atom } from "recoil";

const simpleMenu = atom({
  key: "simpleMenu",
  default: {
    menu: [
      {
        icon: "Inbox",
        pathname: "/",
        title: "Dashboard"
      },
      {
        icon: "Inbox",
        pathname: "/daftar-member",
        title: "Daftar member"
      },
      {
        icon: "Trello",
        pathname: "/bonus-daftar",
        title: "Bonus Pendaftaran"
      },
      {
        icon: "Banknote",
        pathname: "/bonus-gelombang",
        title: "Bonus Gelombang"
      },
      {
        icon: "Mail",
        pathname: "/pengumuman/admin",
        title: "Pengumuman"
      },

      {
        icon: "Banknote",
        pathname: "/profile",
        title: "Profile"
      },
      {
        icon: "Mail",
        pathname: "/rekrut-member",
        title: "Hasil Rekrut"
      },

      {
        icon: "Banknote",
        pathname: "/daftar-admin",
        title: "Daftar Admin"
      },
    ],
  },
});

export { simpleMenu };
