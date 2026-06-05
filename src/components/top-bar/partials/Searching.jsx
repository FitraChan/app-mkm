import React, {useState} from "react";
import {Lucide} from "@/base-components";
import classnames from "classnames";
import * as $_ from "lodash";
import {faker as $f} from "@/utils";

export default function Searching() {
    const [searchDropdown, setSearchDropdown] = useState(false);
    const showSearchDropdown = () => {
        setSearchDropdown(true);
    };
    const hideSearchDropdown = () => {
        setSearchDropdown(false);
    };


    return (
        <div className="intro-x relative mr-3 sm:mr-6">
            <div className="search hidden sm:block">
                <input
                    type="text"
                    className="search__input form-control border-transparent"
                    placeholder="Search..."
                    onFocus={showSearchDropdown}
                    onBlur={hideSearchDropdown}
                />
                <Lucide
                    icon="Search"
                    className="search__icon dark:text-slate-500"
                />
            </div>
            <a className="notification sm:hidden" href="">
                <Lucide
                    icon="Search"
                    className="notification__icon dark:text-slate-500"
                />
            </a>
            <div
                className={classnames({
                    "search-result": true,
                    show: searchDropdown,
                })}
            >
                <div className="search-result__content">
                    <div className="search-result__content__title">Pages</div>
                    <div className="mb-5">
                        <a href="" className="flex items-center">
                            <div className="w-8 h-8 bg-success/20 dark:bg-success/10 text-success flex items-center justify-center rounded-full">
                                <Lucide icon="Inbox" className="w-4 h-4" />
                            </div>
                            <div className="ml-3">Mail Settings</div>
                        </a>
                        <a href="" className="flex items-center mt-2">
                            <div className="w-8 h-8 bg-pending/10 text-pending flex items-center justify-center rounded-full">
                                <Lucide icon="Users" className="w-4 h-4" />
                            </div>
                            <div className="ml-3">Users & Permissions</div>
                        </a>
                        <a href="" className="flex items-center mt-2">
                            <div className="w-8 h-8 bg-primary/10 dark:bg-primary/20 text-primary/80 flex items-center justify-center rounded-full">
                                <Lucide icon="CreditCard" className="w-4 h-4" />
                            </div>
                            <div className="ml-3">Transactions Report</div>
                        </a>
                    </div>
                    <div className="search-result__content__title">Users</div>
                    <div className="mb-5">
                        {$_.take($f(), 4).map((faker, fakerKey) => (
                            <a
                                key={fakerKey}
                                href=""
                                className="flex items-center mt-2"
                            >
                                <div className="w-8 h-8 image-fit">
                                    <img
                                        alt="Midone Tailwind HTML Admin Template"
                                        className="rounded-full"
                                        src={faker.photos[0]}
                                    />
                                </div>
                                <div className="ml-3">{faker.users[0].name}</div>
                                <div className="ml-auto w-48 truncate text-slate-500 text-xs text-right">
                                    {faker.users[0].email}
                                </div>
                            </a>
                        ))}
                    </div>
                    <div className="search-result__content__title">Products</div>
                    {$_.take($f(), 4).map((faker, fakerKey) => (
                        <a key={fakerKey} href="" className="flex items-center mt-2">
                            <div className="w-8 h-8 image-fit">
                                <img
                                    alt="Midone Tailwind HTML Admin Template"
                                    className="rounded-full"
                                    src={faker.images[0]}
                                />
                            </div>
                            <div className="ml-3">{faker.products[0].name}</div>
                            <div className="ml-auto w-48 truncate text-slate-500 text-xs text-right">
                                {faker.products[0].category}
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}