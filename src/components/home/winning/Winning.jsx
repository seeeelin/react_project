import './style.css';

const Winning = () => {
    const matchHistory = [
        {
            id: 1,
            result: '무',
            type: 'draw',
            date: '2024.05.29',
            score: '3:3',
            vs: '기아',
            vsColor: '#eb1c24',
        },
        {
            id: 2,
            result: '패',
            type: 'loss',
            date: '2024.05.28',
            score: '7:13',
            vs: 'NC',
            vsColor: '#6883a5',
        },
        {
            id: 3,
            result: '패',
            type: 'loss',
            date: '2024.05.25',
            score: '0:2',
            vs: 'KT',
            vsColor: '#f1f1f1',
        },
        {
            id: 4,
            result: '승',
            type: 'win',
            date: '2024.04.22',
            score: '5:4',
            vs: '두산',
            vsColor: '#808aa5',
        },
        {
            id: 5,
            result: '패',
            type: 'loss',
            date: '2024.03.22',
            score: '2:12',
            vs: '한화',
            vsColor: '#ff6600',
        },
        {
            id: 6,
            result: '승',
            type: 'win',
            date: '2024.05.06',
            score: '4:0',
            vs: 'LG',
            vsColor: '#ee4189',
        },
        {
            id: 7,
            result: '패',
            type: 'loss',
            date: '2024.03.22',
            score: '5:13',
            vs: '삼성',
            vsColor: '#317ddb',
        },
        { id: 8, result: '+', type: 'none', date: '경기전', score: '-', vs: '-' },
    ];

    // 승률 계산 로직 (승리 수 / 전체 경기 수)
    const totalGames = matchHistory.filter((item) => item.type !== 'none').length;
    const winCount = matchHistory.filter((item) => item.type === 'win').length;
    const winRate = Math.round((winCount / totalGames) * 100);

    // SVG 차트 설정
    const radius = 45; // 두께가 두꺼워지므로 반지름을 살짝 줄여 여백 확보
    const strokeWidth = 60; // 그래프 두께 (원하는 만큼 조절)
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (winRate / 100) * circumference;

    return (
        <section className="winning_rate">
            <div className="bg_lines">
                {[...Array(11)].map((_, i) => (
                    <span key={i}></span>
                ))}
            </div>

            <div className="inner">
                <div className="title_area">
                    <h2>2025 직관승률</h2>
                </div>

                <div className="content_area">
                    {/* SVG 원형 그래프 영역 */}
                    <div className="chart_box">
                        <svg width="150" height="150" viewBox="0 0 120 120">
                            {/* 배경 원 */}
                            <circle
                                cx="60"
                                cy="60"
                                r={radius}
                                stroke="#e6e6e6"
                                strokeWidth="15" //그래프 두께
                                fill="transparent"
                            />
                            {/* 데이터 원 (승률) */}
                            <circle
                                cx="60"
                                cy="60"
                                r={radius}
                                stroke="url(#chartGradient)" // 그라데이션 적용
                                strokeWidth="15" //그래프 두께
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round" // 끝부분 둥글게
                                fill="transparent"
                                transform="rotate(-90 60 60)" // 시작점을 위쪽으로
                                className="progress_bar"
                            />
                            {/* 그라데이션 정의 */}
                            <defs>
                                <linearGradient
                                    id="chartGradient"
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="0%"
                                >
                                    <stop offset="0%" stopColor="#8b0000" />
                                    <stop offset="100%" stopColor="#c3405f" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="percent_text">
                            <span className="number">{winRate}</span>
                            <span className="unit">%</span>
                        </div>
                    </div>

                    <div className="history_list">
                        {matchHistory.map((item, i) => (
                            <div
                                key={item.id}
                                className={`card ${item.type}`}
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                <div className="card_front">
                                    <span>{item.result}</span>
                                </div>
                                {item.type !== 'none' && (
                                    <div className="card_info">
                                        <p className="date">{item.date}</p>
                                        <p className="score">{item.score}</p>
                                        <p className="vs" style={{ color: item.vsColor }}>
                                            vs {item.vs}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Winning;
