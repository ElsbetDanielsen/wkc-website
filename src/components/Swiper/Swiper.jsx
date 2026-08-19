import styles from "./swiper.module.css"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCoverflow, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/swiper-bundle.css"
import "swiper/css/effect-coverflow"
import "swiper/css/autoplay"
import swiperPics from "../../hooks/swiperData"

function Slider() {

  return (
    <>
      <Swiper
        modules={[EffectCoverflow, Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        effect='slide'
        speed={1000}
        centeredSlides={true}
        loop={true}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 1.5,
          slideShadows: false,
        }}
        className={styles.swiperContainer}
      >
        {swiperPics.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img.src} alt={`Slide ${index + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
}

export default Slider