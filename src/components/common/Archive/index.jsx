import Footer from '../common/footer/Footer';
import Header from '../common/header/Header';
import Visual from '../home/visual/Visual';

// Content1 대신 실제 컴포넌트 이름으로 임포트하세요 (예: Fairy)
import Fairy from '../home/fairy/Fairy';
// Content2 대신 Lucky라는 직관적인 이름을 사용하는 것을 추천합니다.
import Lucky from '../home/lucky/Lucky';

import './style.css';

const Home = () => {
    return (
        <>
            <Header />
            <Visual />

            {/* 임포트한 이름과 태그 이름을 일치시켜야 합니다. */}
            <Fairy />
            <Lucky />

            <Footer />
        </>
    );
};

export default Home;
