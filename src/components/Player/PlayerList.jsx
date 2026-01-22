import React, { useState } from 'react';
import PlayerVisual from './PlayerVisual';
import PlayerFilter from './PlayerFilter'; // 새로 만든 파일 임포트
import PlayerSearchForm from './PlayerSearchForm';
import PlayerContent from './PlayerContent';

// 데이터 임포트
import playerListData from '../../assets/api/PlayerListData';
import playerMenuData from '../../assets/api/playerData';

import './style.css';

const PlayerList = () => {
    // 원본 데이터를 상태로 관리합니다.
    const [originData, setOriginData] = useState(playerListData);
    const [data, setData] = useState(playerListData);
    const [menus, setMenus] = useState(playerMenuData);
    const [text, setText] = useState('');

    // 1. 찜하기 기능
    const onLike = (id) => {
        const update = (list) =>
            list.map((item) => (item.id === id ? { ...item, isLike: !item.isLike } : item));
        setData((prev) => update(prev));
        setOriginData((prev) => update(prev));
    };

    // 2. 탭 필터링 (포지션 & 관심선수)
    const onShow = (name) => {
        let result = originData;
        if (name === 'wish') {
            result = originData.filter((item) => item.isLike);
        } else if (name !== 'all') {
            result = originData.filter((item) => item.position === name);
        }
        setData(result);
        setMenus(
            menus.map((menu) =>
                menu.name === name ? { ...menu, isClass: true } : { ...menu, isClass: false }
            )
        );
    };

    // 3. 팀별 셀렉트 필터링
    const onTeamFilter = (teamName) => {
        if (teamName === '') {
            setData(originData);
        } else {
            setData(originData.filter((item) => item.team === teamName));
        }
    };

    // 4. 이름 검색
    const changeInput = (e) => {
        const { value } = e.target;
        setText(value);
        setData(
            value === '' ? originData : originData.filter((item) => item.title.includes(value))
        );
    };

    // 5. 정렬
    const onSort = (value) => {
        if (!value) return;
        setData([...data].sort((a, b) => a[value].localeCompare(b[value])));
    };

    return (
        <div className="player_page">
            <PlayerVisual />
            <div className="inner">
                <PlayerFilter menus={menus} onShow={onShow} />
                <PlayerSearchForm
                    onSort={onSort}
                    onTeamFilter={onTeamFilter}
                    changeInput={changeInput}
                    text={text}
                />
                {data.length > 0 ? (
                    <PlayerContent data={data} onLike={onLike} />
                ) : (
                    <div className="no_data" style={{ textAlign: 'center', padding: '100px 0' }}>
                        해당하는 선수가 없습니다.
                    </div>
                )}
            </div>
        </div>
    );
};

export default PlayerList;
