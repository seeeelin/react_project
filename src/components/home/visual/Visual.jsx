import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules'; // 페이드 효과 추가 추천

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade'; // 페이드 효과 CSS
import './style.css';

const Visual = () => {
    // 이미지 데이터 배열화 (유지보수 용이)
    const slideData = [
        {
            id: 1,
            img: '/images/main_visual01.png',
            title: 'WITNESS THE VICTORY',
            btnText: '오늘 경기 기록하기',
        },
        {
            id: 2,
            img: '/images/main_visual02.png',
            title: 'RECORD THE GLORY',
            btnText: '오늘 경기 기록하기',
        },
        {
            id: 3,
            img: '/images/main_visual03.png',
            title: 'BEYOND THE STADIUM',
            btnText: '오늘 경기 기록하기',
        },
    ];

    return (
        <section id="visual">
            <Swiper
                className="main-banner"
                modules={[Pagination, Autoplay, EffectFade]}
                effect="fade" // 슬라이드 전환을 더 고급스럽게 변경
                pagination={{ clickable: true }}
                loop
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                speed={1000}
            >
                {slideData.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div className="img-box">
                            <img src={slide.img} alt={slide.title} />
                        </div>
                        <div className="txt-box">
                            <h2>{slide.title}</h2>
                            <button className="btn-more">+ {slide.btnText}</button>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default Visual;
