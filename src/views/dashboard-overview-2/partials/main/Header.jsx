import React from "react";
import linkVidio from "@/utils/linkVidio";
import YoutubeVidio from "@/views/dashboard-overview-2/partials/main/YoutubeVidio";
import CopyLink from "@/views/dashboard-overview-2/partials/main/CopyLink";
import ReportMember from "@/views/dashboard-overview-2/partials/main/ReportMember";

export default function Header({ profile }) {
    return (
        <div className="col-span-12 2xl:col-span-9">
            <ReportMember />
            <CopyLink profile={profile} />
            <div className="grid grid-cols-9 gap-6 mt-5">
                {
                    linkVidio().map((data, index) => (
                        <YoutubeVidio index={index} vidio={data} />
                    ))
                }
            </div>
        </div>
    )
}
