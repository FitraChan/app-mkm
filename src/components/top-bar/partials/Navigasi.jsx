import React from "react";

export default function Navigasi({ title }) {
    return (
        <nav aria-label="breadcrumb" className="-intro-x h-[45px] mr-auto">
            <ol className="breadcrumb breadcrumb-light">
                <li className="breadcrumb-item">
                    <a href="#">Application</a>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                    {title}
                </li>
            </ol>
        </nav>
    )
}