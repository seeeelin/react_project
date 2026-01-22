import React, { useState } from 'react';
import './style.css';

const ArchiveList = () => {
    const [matches, setMatches] = useState([
        {
            id: 1,
            date: '05.05 MON',
            stadium: '고척스카이돔',
            home: 'HEROES',
            hScore: 1,
            aScore: 13,
            away: 'TIGERS',
            result: 'lose',
        },
        {
            id: 2,
            date: '05.06 TUE',
            stadium: '고척스카이돔',
            home: 'HEROES',
            hScore: 5,
            aScore: 3,
            away: 'TIGERS',
            result: 'win',
        },
        {
            id: 3,
            date: '05.07 WED',
            stadium: '고척스카이돔',
            home: 'HEROES',
            hScore: 11,
            aScore: 10,
            away: 'TIGERS',
            result: 'win',
        },
        {
            id: 4,
            date: '05.05 MON',
            stadium: '챔피언스필드',
            home: 'HEROES',
            hScore: 5,
            aScore: 7,
            away: 'TIGERS',
            result: 'lose',
        },
        {
            id: 5,
            date: '05.06 TUE',
            stadium: '챔피언스필드',
            home: 'HEROES',
            hScore: 7,
            aScore: 3,
            away: 'TIGERS',
            result: 'win',
        },
        {
            id: 6,
            date: '05.07 WED',
            stadium: '챔피언스필드',
            home: 'HEROES',
            hScore: 3,
            aScore: 3,
            away: 'TIGERS',
            result: 'draw',
        },
    ]);

    // 현재 수정 중인 항목의 ID를 저장하는 상태
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState({ home: '', away: '' });

    // 삭제 기능
    const onDelete = (id) => {
        if (window.confirm('기록을 삭제하시겠습니까?')) {
            setMatches(matches.filter((match) => match.id !== id));
        }
    };

    // 수정 모드 진입
    const startEdit = (match) => {
        setEditingId(match.id);
        setEditValue({ home: match.home, away: match.away });
    };

    // 수정 완료 저장
    const saveEdit = (id) => {
        setMatches(
            matches.map((m) =>
                m.id === id ? { ...m, home: editValue.home, away: editValue.away } : m
            )
        );
        setEditingId(null); // 수정 모드 종료
    };

    return (
        <div className="archive_list_container">
            <ul className="match_items_wrap">
                {matches.map((match) => (
                    <li
                        key={match.id}
                        className={`match_card ${editingId === match.id ? 'editing' : ''}`}
                    >
                        {/* 왼쪽: 홈팀 (HEROES) */}
                        <div className="card_left">
                            <span className="match_date">{match.date}</span>
                            {editingId === match.id ? (
                                <input
                                    className="edit_input"
                                    value={editValue.home}
                                    onChange={(e) =>
                                        setEditValue({ ...editValue, home: e.target.value })
                                    }
                                />
                            ) : (
                                <strong
                                    className={`team_name ${match.result === 'win' ? 'win_color' : ''}`}
                                >
                                    {match.home}
                                </strong>
                            )}
                        </div>

                        {/* 중앙: 스코어 표시 영역 */}
                        <div className="card_center">
                            <span className="stadium_name">{match.stadium}</span>
                            <div className="score_display">
                                {/* 홈팀 스코어: 승리 시 win_color 적용 */}
                                <span
                                    className={`score_num ${match.result === 'win' ? 'win_color' : ''}`}
                                >
                                    {match.hScore}
                                </span>

                                <span className="score_divider">:</span>

                                {/* 어웨이팀 스코어: 패배 시(상대팀 승리 시) lose_color 적용 */}
                                <span
                                    className={`score_num ${match.result === 'lose' ? 'lose_color' : ''}`}
                                >
                                    {match.aScore}
                                </span>
                            </div>
                        </div>

                        {/* 오른쪽: 어웨이팀 (TIGERS) */}
                        <div className="card_right">
                            <div className="tool_icons">{/* ... 수정/삭제 버튼 로직 동일 */}</div>
                            {editingId === match.id ? (
                                <input
                                    className="edit_input"
                                    value={editValue.away}
                                    onChange={(e) =>
                                        setEditValue({ ...editValue, away: e.target.value })
                                    }
                                />
                            ) : (
                                <strong
                                    className={`team_name ${match.result === 'lose' ? 'lose_color' : ''}`}
                                >
                                    {match.away}
                                </strong>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ArchiveList;
