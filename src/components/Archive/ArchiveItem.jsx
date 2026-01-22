import React from 'react';

const ArchiveItem = ({ item, onUpdate }) => {
    // 1. 직관 날짜 입력 여부 확인
    const isVisited = item.myDate !== '';
    // 2. 승리 여부 판독 (result가 'win'인지 확인)
    const isWin = item.result === 'win';

    return (
        <div className={`archive_card ${isVisited ? 'visited' : ''}`}>
            <div className="card_header">
                <span className="stadium_tag">{item.stadium}</span>
                <span className="date_text">{item.date}</span>
            </div>

            <div className="score_info">
                <div className="team_box">
                    <span className="team_name">{item.home}</span>
                    <span className="score_num">{item.hScore}</span>
                </div>
                <div className="vs_divider">VS</div>
                <div className="team_box">
                    <span className="score_num">{item.aScore}</span>
                    <span className="team_name">{item.away}</span>
                </div>
            </div>

            <div className="visit_record_area">
                <div className="input_group">
                    <label>직관일</label>
                    <input
                        type="date"
                        value={item.myDate}
                        onChange={(e) => onUpdate(item.id, 'myDate', e.target.value)}
                    />
                </div>

                {/* 🌟 승요/패요 판독 아이콘 영역 */}
                {isVisited && (
                    <div className={`result_status ${isWin ? 'win' : 'lose'}`}>
                        {isWin ? (
                            <div className="status_content">
                                <span className="icon">🧚‍♂️</span>
                                <span className="text">승리요정 등판!</span>
                            </div>
                        ) : (
                            <div className="status_content">
                                <span className="icon">☁️</span>
                                <span className="text">아쉬운 패요...</span>
                            </div>
                        )}
                    </div>
                )}

                <div className="input_group">
                    <input
                        type="text"
                        placeholder="짧은 직관 소감을 남겨보세요"
                        value={item.memo || ''}
                        onChange={(e) => onUpdate(item.id, 'memo', e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
};

export default ArchiveItem;
