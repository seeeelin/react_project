import React from 'react';
import PlayerItem from './PlayerItem';

const PlayerContent = ({ data, onLike }) => {
    return (
        <div className="player_content">
            <ul className="player_list_grid">
                {data.map((item) => (
                    <PlayerItem key={item.id} item={item} onLike={onLike} />
                ))}
            </ul>
        </div>
    );
};

export default PlayerContent;
