// src/assets/api/matchData.js

const matchData = [
    {
        id: 1,
        date: '05.05 MON',
        stadium: '고척스카이돔',
        home: 'HEROES',
        hScore: 1,
        aScore: 13,
        away: 'TIGERS',
        result: 'lose', // HEROES 기준 결과
    },
    {
        id: 2,
        date: '05.06 TUE',
        stadium: '고척스카이돔',
        home: 'HEROES',
        hScore: 3,
        aScore: 5,
        away: 'TIGERS',
        result: 'lose',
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
        date: '05.27 TUE',
        stadium: '챔피언스필드',
        home: 'HEROES',
        hScore: 5,
        aScore: 7,
        away: 'TIGERS',
        result: 'lose',
    },
    {
        id: 5,
        date: '05.28 WED',
        stadium: '챔피언스필드',
        home: 'HEROES',
        hScore: 7,
        aScore: 13,
        away: 'TIGERS',
        result: 'lose',
    },
    {
        id: 6,
        date: '05.29 THU',
        stadium: '챔피언스필드',
        home: 'HEROES',
        hScore: 3,
        aScore: 3,
        away: 'TIGERS',
        result: 'draw', // 3:3이지만 편의상 win 혹은 draw로 설정 가능
    },
    {
        id: 7,
        date: '06.12 WED',
        stadium: '잠실야구장',
        home: 'LG',
        hScore: 2,
        aScore: 5,
        away: 'HEROES',
        result: 'win',
    },
];

export default matchData;
