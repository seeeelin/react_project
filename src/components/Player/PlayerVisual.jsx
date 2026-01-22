import './style.css';

const PlayerVisual = () => {
    return (
        <section className="player_visual">
            <div className="inner">
                <div className="visual_container">
                    <div className="main_banner">
                        {/* 배경 통 이미지 */}
                        <img src="/images/my_player_main.png" alt="김재웅" className="main_img" />

                        {/* 텍스트와 버튼을 포함한 오버레이 */}
                        <div className="visual_overlay">
                            {/* 2. 하트 버튼 (상단 배치) */}
                            <button className="favorite_btn">
                                <i className="fa-solid fa-heart"></i>
                            </button>

                            {/* 1. 오른쪽 정렬될 텍스트 그룹 */}
                            <div className="info_text_wrap">
                                <span className="player_no">NO.28</span>
                                <h2 className="player_name">김재웅</h2>
                                <p className="player_stats">EAR : 4.22</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PlayerVisual;
