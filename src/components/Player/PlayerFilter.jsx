import React from 'react';

const PlayerFilter = ({ menus, onShow }) => {
    return (
        <nav className="player_filter" style={{ marginBottom: '20px' }}>
            {menus.map(menu => (
                <button 
                    key={menu.id} 
                    className={menu.isClass ? 'on' : ''} 
                    onClick={() => onShow(menu.name)}
                    style={{ margin: '0 5px', padding: '10px 20px', cursor: 'pointer' }}
                >
                    {menu.text}
                </button>
            ))}
        </nav>
    );
};

export default PlayerFilter;