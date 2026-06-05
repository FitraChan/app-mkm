import React from "react";
import {
    Dropdown,
    DropdownContent,
    DropdownDivider,
    DropdownHeader, DropdownItem,
    DropdownMenu,
    DropdownToggle, Lucide
} from "@/base-components";
import {Link} from "react-router-dom";
//import {IMAGE_URL} from "@/utils/api";

export default function AccountMenu({ props }) {

    return (
        <Dropdown className="intro-x w-8 h-8">
            <DropdownToggle
                tag="div"
                role="button"
                className="w-8 h-8 rounded-full overflow-hidden shadow-lg image-fit zoom-in"
            >
                <img
                    alt="Midone Tailwind HTML Admin Template"
                    src={`${props.profile.foto}`}
                />
            </DropdownToggle>
            <DropdownMenu className="w-56">
                <DropdownContent className="bg-primary/80 before:block before:absolute before:bg-black before:inset-0 before:rounded-md before:z-[-1] text-white">
                    <DropdownHeader tag="div" className="!font-normal">
                        <div className="font-medium">{props.profile.name}</div>
                        <div className="text-xs text-white/70 mt-0.5 dark:text-slate-500">
                            {props.profile.email}
                        </div>
                    </DropdownHeader>
                    <DropdownDivider className="border-white/[0.08]" />
                    <Link to="/profile">
                        <DropdownItem className="hover:bg-white/5">
                            <Lucide icon="User" className="w-4 h-4 mr-2" /> Profile
                        </DropdownItem>
                    </Link>
                    <DropdownDivider className="border-white/[0.08]" />
                    <DropdownItem className="hover:bg-white/5" onClick={props.logout}>
                        <Lucide icon="ToggleRight" className="w-4 h-4 mr-2"/> Logout
                    </DropdownItem>
                </DropdownContent>
            </DropdownMenu>
        </Dropdown>
    )
}
