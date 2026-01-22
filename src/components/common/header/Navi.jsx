import { Link } from 'react-router-dom';

const Navi = () => {
    return (
        <nav className="nav">
            <ul className="gnb">
                <li>
                    <Link to="/">Overview</Link>
                </li>
                <li>
                    <Link to="/archive">Archive</Link>
                </li>
                <li>
                    <Link to="/player">My Player</Link>
                </li>
                <li>
                    {/* 티켓 예매 사이트 연결 (예: 인터파크) */}
                    <a
                        href="https://ticket.interpark.com/Contents/Sports/GoodsInfo?SportsCode=07001&TeamCode=PB003"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Ticket
                    </a>
                </li>
                <li>
                    {/* 공식 굿즈 샵 연결 */}
                    <a
                        href="https://interparkmdshop.com/category/%ED%82%A4%EC%9B%80%ED%9E%88%EC%96%B4%EB%A1%9C%EC%A6%88/29/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Shop
                    </a>
                </li>
            </ul>
        </nav>
    );
};

export default Navi;
