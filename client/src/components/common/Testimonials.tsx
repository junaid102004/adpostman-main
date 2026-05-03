// components/TestimonialCarousel.tsx

import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { FC, useState } from "react";
import { MaterialSymbolsChevronRight } from "@/icons/MaterialSymbolsCalendarToday";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Register Swiper modules
SwiperCore.use([Navigation]);

interface Testimonial {
  image: string;
  name: string;
  position: string;
  description: string;
}

const testimonials: Testimonial[] = [
  {
    image: "/images/writer.png",
    name: "Meghraj Singh",
    position: "Business Owner",
    description:
      "Lorem Ipsum is simply dummy text of printing and typesetting industry.",
  },
  {
    image: "/images/writer.png",
    name: "Jane Doe",
    position: "Marketing Manager",
    description: "Lorem Ipsum has been the industry’s standard dummy text.",
  },
  {
    image: "/images/writer.png",
    name: "John Smith",
    position: "Software Engineer",
    description:
      "It has survived not only five centuries, but also the leap into electronic typesetting.",
  },
  {
    image: "/images/writer.png",
    name: "Jane Doe",
    position: "Marketing Manager",
    description: "Lorem Ipsum has been the industry’s standard dummy text.",
  },
  {
    image: "/images/writer.png",
    name: "John Smith",
    position: "Software Engineer",
    description:
      "It has survived not only five centuries, but also the leap into electronic typesetting.",
  },
  {
    image: "/images/writer.png",
    name: "Jane Doe",
    position: "Marketing Manager",
    description: "Lorem Ipsum has been the industry’s standard dummy text.",
  },
  {
    image: "/images/writer.png",
    name: "John Smith",
    position: "Software Engineer",
    description:
      "It has survived not only five centuries, but also the leap into electronic typesetting.",
  },
];

const TestimonialCarousel: FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative">
      <div className="absolute left-0 md:left-[40px] lg:left-[90px] md:top-[27%] top-[25%] transform -translate-y-1/2 z-10">
        <button className="custom-button-prev cursor-pointer border-2 border-theme-orange rounded-full w-[40px] h-[40px] flex items-center justify-center text-center text-theme-orange text-[20px] font-bold hover:bg-theme-orange hover:text-white">
         
          <span>{`<`}</span>
        </button>
      </div>
      <div className="absolute right-0 md:right-[40px] lg:right-[90px] md:top-[27%] top-[25%] transform -translate-y-1/2 z-10 ">
        <div className="custom-button-next cursor-pointer border-2 border-theme-orange rounded-full w-[40px] h-[40px] flex items-center justify-center text-center text-theme-orange hover:bg-theme-orange hover:text-white text-[20px] font-bold">
         <div>{`>`}</div> 
        </div>
      </div>
      <Swiper
  modules={[Autoplay, Navigation]}
  autoplay={{ delay: 1500000 }}
  spaceBetween={1}
  loop={true}
  centeredSlides={true}
  onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
  onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
  navigation={{
    nextEl: ".custom-button-next",
    prevEl: ".custom-button-prev",
  }}
  className="w-full max-w-4xl h-[100vh] max-h-[500px] mx-auto"
  breakpoints={{
    // When window width is >= 640px (sm)
   
    // When window width is >= 768px (md)
    768: {
      slidesPerView: 3, // 3 items per row
    }, 
    1024: {
      slidesPerView: 5, // 3 items per row
    },
    // When window width is >= 1024px (lg)
 
    // When window width is below 640px (sm)
    0: {
      slidesPerView: 1, // 1 item per row
    },
  }}
>
  {testimonials.map((testimonial, index) => (
    <SwiperSlide key={index}>
      <div className="flex flex-col items-center justify-center h-full">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-30 h-30 rounded-full object-cover mb-4 transition-transform duration-300"
          style={{
            transform: activeIndex === index ? "scale(1.5)" : "scale(1)",
          }}
        />
       
          <div style={{visibility: activeIndex === index ? 'visible': 'hidden'}} className={`h-[200px] text-center mt-4`}>
            <p className="text-sub-theme mb-2  font-lexend font-normal text-center text-[15px]">
              {testimonial.description}
            </p>
            <h3 className="font-extrabold whitespace-nowrap  mb-1 text-[26px] text-theme">
              {testimonial.name}
            </h3>
            <p className=" text-sub-theme text-center text-[14px]">
              {testimonial.position}
            </p>
          </div>
      </div>
    </SwiperSlide>
  ))}
</Swiper>

    </div>
  );
};

export default TestimonialCarousel;
