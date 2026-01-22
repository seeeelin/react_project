import React, { useState } from 'react'; // 1. useState 임포트 추가
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import './style.css';

const Fairy = () => {
    // 데이터 정의 (이미지 경로 및 텍스트)
    const luckyPlayers = [
        {
            id: 1,
            img: '/images/luckycham02.png',
            no: 'No.14',
            name: '박수종',
            stats: '4타수 3안타',
        },
        { id: 2, img: '/images/luckycham01.png', no: 'No.2', name: '이주형', stats: '3타수 2안타' },
        {
            id: 3,
            img: '/images/luckycham03.png',
            no: 'No.13',
            name: '최주환',
            stats: '3타수 2안타',
        },
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="lucky_section">
            <div className="inner">
                <div className="lucky_title">
                    <h2>나의 승리요정 Top3</h2>
                </div>

                <div className="lucky_container" style={containerStyle}>
                    {/* 1. 고정된 배경 및 툴 레이어 (z-index 조절로 이미지 뒤나 앞에 배치) */}
                    <div className="fixed-ui" style={fixedStyle}>
                        {/* 고정된 위치에서 텍스트만 변경 */}
                        <div className="info-text" style={textStyle}>
                            <p className="player_no_name">
                                {luckyPlayers[activeIndex].no} {luckyPlayers[activeIndex].name}
                            </p>
                            <h1 className="player_stats">{luckyPlayers[activeIndex].stats}</h1>
                        </div>
                    </div>

                    {/* 2. 실제 슬라이드 (이미지 부분) */}
                    <Swiper
                        modules={[Navigation]}
                        navigation={true}
                        centeredSlides={true}
                        slidesPerView={2.5} // 양 옆 이미지가 살짝 보이게 설정
                        loop={true}
                        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                        style={{ height: '100%', width: '100%' }}
                    >
                        {luckyPlayers.map((player, index) => (
                            <SwiperSlide key={player.id} style={slideStyle}>
                                <img
                                    src={player.img}
                                    alt={player.name}
                                    style={{
                                        width: 'auto',
                                        height: '80%',
                                        transition: '0.4s ease',
                                        // 현재 중앙에 있는 이미지만 선명하고 크게
                                        opacity: activeIndex === index ? 1 : 0.3,
                                        transform:
                                            activeIndex === index ? 'scale(1.1)' : 'scale(0.8)',
                                    }}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

// --- 스타일 정의 (가독성을 위해 객체로 분리) ---

const containerStyle = {
    position: 'relative',
    height: '600px',
    overflow: 'hidden',
};

const fixedStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 1, // 이미지보다 뒤에 두려면 낮은 숫자, 앞에 두려면 높은 숫자
    width: '100%',
    textAlign: 'center',
    pointerEvents: 'none', // 클릭 이벤트가 아래 Swiper에 전달되도록 필수 설정
};

const circleStyle = {
    width: '450px',
    height: '450px',
    // background: 'radial-gradient(circle, #d6006e 0%, #7a003f 100%)',
    borderRadius: '50%',
    margin: '0 auto',
};

const textStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    color: 'white',
    width: '100%',
};

const slideStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
};

export default Fairy;
