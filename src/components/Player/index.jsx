import { useState } from 'react';
import playerListData from '../../assets/api/PlayerListData';
import playerData from '../../assets/api/playerData';

import PlayerFilter from './PlayerFilter';
import PlayerSearchForm from './PlayerSearchForm';
import PlayerContent from './PlayerContent';
import './style.css';

const Player = () => {
    const [menus, setMenus] = useState(playerData);
    const [teamFilter, setTeamFilter] = useState('');
    const [sortKey, setSortKey] = useState('title');
    const [text, setText] = useState('');
    const [positionFilter, setPositionFilter] = useState('all');

    const onShow = (name) => {
        setPositionFilter(name);
        setMenus(
            menus.map((item) =>
                item.name === name ? { ...item, isClass: true } : { ...item, isClass: false }
            )
        );
    };

    // 🌟 실시간 필터링 로직
    const filteredData = playerListData.filter((item) => {
        // 1. 이름 검색 (공백 제거 및 대소문자 무시)
        const isSearchMatch =
            text.trim() === ''
                ? true
                : item.title.toLowerCase().includes(text.trim().toLowerCase());

        // 2. 포지션 & 관심선수 필터
        let isPositionMatch = false;
        if (positionFilter === 'all') isPositionMatch = true;
        else if (positionFilter === 'wish') isPositionMatch = item.isLike === true;
        else isPositionMatch = item.position === positionFilter;

        // 3. 팀 필터 (MLB 그룹 매칭 최적화)
        let isTeamMatch = false;
        if (teamFilter === '') {
            isTeamMatch = true;
        } else if (teamFilter === 'MLB') {
            // 데이터의 team 필드에 아래 키워드가 하나라도 포함되면 MLB로 간주
            const mlbKeywords = [
                '애틀랜타브레이브스',
                '샌프란시스코자이언츠',
                'LA다저스',
                '샌디에이고파드리스',
            ];
            isTeamMatch = mlbKeywords.some((keyword) => item.team.includes(keyword));
        } else {
            isTeamMatch = item.team === teamFilter;
        }

        return isSearchMatch && isPositionMatch && isTeamMatch;
    });

    // 🌟 4. 정렬 로직 (숫자 정렬 대응 추가)
    const sortedData = [...filteredData].sort((a, b) => {
        if (sortKey === 'number') {
            // "no.7"에서 숫자만 추출하여 비교
            const numA = parseInt(a.number.replace(/[^0-9]/g, ''));
            const numB = parseInt(b.number.replace(/[^0-9]/g, ''));
            return numA - numB;
        }
        if (a[sortKey] < b[sortKey]) return -1;
        if (a[sortKey] > b[sortKey]) return 1;
        return 0;
    });

    // 디버깅용: 콘솔에서 필터 상태 확인 (F12 누르기)
    console.log(`팀:${teamFilter}, 포지션:${positionFilter}, 결과수:${sortedData.length}`);

    return (
        <div className="player_page">
            <div className="inner">
                <PlayerFilter menus={menus} onShow={onShow} />
                <PlayerSearchForm
                    onTeamFilter={setTeamFilter}
                    onSort={setSortKey}
                    changeInput={(e) => setText(e.target.value)}
                    text={text}
                    isExpanded={teamFilter !== ''} // 🌟 팀 선택 시 true 전달
                />
                <PlayerContent data={sortedData} />
            </div>
        </div>
    );
};

export default Player;
