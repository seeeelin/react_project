// src/pages/Player/index.jsx

import React from 'react';
// 기존 '../components/Player/PlayerList' 에서
// 아래와 같이 '../../' (두 단계 위로) 수정해야 합니다.
import PlayerList from '../../components/Player/PlayerList';
import './style.css';

const Player = () => {
    return (
        <div className="player_page_container">
            {/* PlayerList 내부에 Visual이 이미 포함되어 있다면 
                여기서는 PlayerList만 호출하면 됩니다. */}
            <PlayerList />
        </div>
    );
};

export default Player;
