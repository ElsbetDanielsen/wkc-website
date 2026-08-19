import HoverVideoPlayer from 'react-hover-video-player'
import { useState } from 'react'


const Video = ({ video, overlayPhoto }) => {
    const [muted, setMuted] = useState(false)

    return (
        <HoverVideoPlayer
            className='w-full'
            videoSrc={video}
            type="video/mp4"
            loadingOverlay={<div>Loading...</div>}
            loadingStateTimeout={1000}
            restartOnPaused
            onMouseOver={() => setMuted(false)}
            onMouseLeave={() => setMuted(true)}
            muted={muted}
            pausedOverlay={
                <img src={overlayPhoto} />
            }
        />
    )
}

function Film() {

    return (
        <div className="xxs:mt-10 grid grid-cols-1 xs:mb-20 lg:grid-cols-3 gap-3 md:mt-6 lg:mb-0 mx-14">
            <Video video={"/assets/film/reel.mp4"} />

            <div>
                <Video video={"/assets/film/ensomhed.mp4"} overlayPhoto={"/assets/img/overlay/ensomhed.jpg"} />
                <Video video={"/assets/film/motion-in-berlin.mp4"} overlayPhoto={"/assets/img/overlay/berlininmotion.jpg"} />
           
                <Video video={"/assets/film/product-commercial.mp4"} overlayPhoto={"/assets/img/overlay/coffee.jpg"} />
                <Video video={"/assets/film/torsdagsbar.mp4"} overlayPhoto={"/assets/img/overlay/torsdagsbar.jpg"} />
            </div>

            <Video video={"/assets/film/edits.mp4"} />
        </div>
    )
}

export default Film