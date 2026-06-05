import React from "react";

export default function SearchDaftarMemberDetail({ keyword, keywordChange }) {
    return (
        <>
            <label className="w-12 flex-none xl:w-auto xl:flex-initial mr-2">
                Search
            </label>
            <input
                id="tabulator-html-filter-value"
                value={keyword}
                onChange={(event => keywordChange(event.target.value))}
                type="text"
                className="form-control sm:w-40 2xl:w-full mt-2 sm:mt-0"
                placeholder="Search..."
            />
        </>
    )
}
