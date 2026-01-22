import React from 'react';

const PlayerItem = ({ item, onLike }) => {
    if (!item) return null;

    const { id, title, number, team, img, isLike, position } = item;

    return (
        <li className={`player_card ${team}`}>
            <div className="card_inner">
                {/* 찜하기 버튼 */}
                <button
                    className={`wish_btn ${isLike ? 'active' : ''}`}
                    onClick={() => id && onLike(id)}
                >
                    <i className={isLike ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
                </button>

                {/* 이미지와 텍스트가 겹치는 영역 */}
                <div className="img_wrap">
                    <div className="img_box">
                        <img src={img} alt={title} />
                    </div>

                    <div className="player_overlay_label">
                        {/* 왼쪽: 가장 중요한 이름 중심 */}
                        <div className="main_info">
                            <span className="num_text">{number}</span>
                            <strong className="name_text">{title}</strong>
                        </div>

                        {/* 오른쪽: 보조적인 팀과 번호 */}
                        <div className="sub_info">
                            <span className="pos_text">{position}</span>
                            <span className="team_text">{team}</span>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};

export default PlayerItem;
