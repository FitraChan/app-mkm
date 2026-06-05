export default function YoutubeVidio({ vidio, index }) {
    return (
        <div
            key={index}
            className="intro-y col-span-12 md:col-span-12 lg:col-span-3 mr-5"
        >
            <div className="box">
                <div className="p-1">
                    <iframe
                        className="rounded-md p-1"
                        src={vidio}
                        allowFullScreen

                    />
                </div>
            </div>
        </div>
    )
}