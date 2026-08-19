import HomePageHeader from "../components/Header/HomePageHeader.jsx"
import HomeContent from "../components/HomePage/HomeContent.jsx"
import Slider from "../components/Swiper/Swiper.jsx"

function HomePage() {

    return (
        <div className="h-full w-full relative">
          <HomePageHeader />
          <HomeContent />
          <Slider />
        </div>
    )
}

export default HomePage