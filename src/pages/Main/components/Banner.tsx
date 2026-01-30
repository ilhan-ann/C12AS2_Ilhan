import { Swiper, SwiperSlide } from "swiper/react"
import { banner1, banner2 } from "../../../assets/images/index"
import { Pagination, Autoplay, Navigation, Thumbs } from "swiper/modules"
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/thumbs'
import 'swiper/css/free-mode'
import InputBanner from "./InputBanner"


function Banner() {

  return (
    <div className="lg:container mx-auto">
      <div className="overflow-hidden relative h-150">
        <Swiper
          loop={true}
          modules={[Pagination, Autoplay, Navigation, Thumbs]}
          navigation={{
            nextEl: ".btn-next",
            prevEl: ".btn-prev",
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          className="
            h-full
          [&_.swiper-pagination-bullet]:bg-transparent!
            [&_.swiper-pagination-bullet:not(.swiper-pagination-bullet-active)]:border!
            [&_.swiper-pagination-bullet]:opacity-100!
            [&_.swiper-pagination-bullet]:w-3!
            [&_.swiper-pagination-bullet]:rounded-full!
            [&_.swiper-pagination-bullet]:h-3!
          [&_.swiper-pagination-bullet-active]:bg-custom-green!"

        >
          <SwiperSlide>
            <div className="">
              <img className="w-full h-full" src={banner1} alt="" />
        <InputBanner />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="">
              <img className="w-full h-full" src={banner2} alt="" />
              <InputBanner />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  )
}

export default Banner