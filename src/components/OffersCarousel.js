import { A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import chickenOffer from "../assets/offer-chicken.svg";
import noodlesOffer from "../assets/offer-noodles.svg";

const NOODLES = { image: noodlesOffer, text: "50% off noodle bowls" };
const CHICKEN = { image: chickenOffer, text: "Super delicious food, 50% off" };
const OFFERS = [NOODLES, CHICKEN, NOODLES, CHICKEN, NOODLES, CHICKEN];

function OffersCarousel() {
  return (
    <Swiper
      modules={[Pagination, A11y]}
      pagination={{ clickable: true }}
      spaceBetween={24}
      slidesPerView={1.2}
      breakpoints={{ 600: { slidesPerView: 2 }, 900: { slidesPerView: 3 } }}
      className="offers"
    >
      {OFFERS.map(({ image, text }, index) => (
        <SwiperSlide key={index}>
          <img src={image} alt={text} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default OffersCarousel;
