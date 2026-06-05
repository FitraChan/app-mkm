import React from "react";
import {Dropdown, DropdownContent, DropdownItem, DropdownMenu, DropdownToggle, Lucide} from "@/base-components";

export default function OptionsMode({ selectedMode }) {
    return (
        <div className="intro-y flex flex-col sm:flex-row items-center mt-8 ">
            <Dropdown>
                <DropdownToggle className="dropdown-toggle btn px-2 box">
                <span className="w-5 h-5 flex items-center justify-center">
                  <Lucide icon="Settings" className="w-4 h-4" />
                </span>
                </DropdownToggle>
                <DropdownMenu className="w-40">
                    <DropdownContent>
                        <button onClick={() => selectedMode(true)}>
                            <DropdownItem>
                                <Lucide icon="List" className="w-4 h-4 mr-2" />
                                Mode List
                            </DropdownItem>
                        </button>
                        <button onClick={() => selectedMode(false)}>
                            <DropdownItem>
                                <Lucide icon="Grid" className="w-4 h-4 mr-2" /> Mode Grid
                            </DropdownItem>
                        </button>
                    </DropdownContent>
                </DropdownMenu>
            </Dropdown>
        </div>
    )
}
