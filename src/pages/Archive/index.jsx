import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
// 1. 메인용 Visual 대신 아카이브용 컴포넌트들을 임포트하세요.
import ArchiveVisual from '../../components/Archive/ArchiveVisual';
import ArchiveList from '../../components/Archive/ArchiveList';

import './style.css';

const Archive = () => {
    return (
        <div className="archive_page_container">
            <Header />

            {/* 2. 메인용 <Visual />을 지우고 아카이브 전용 부품을 넣습니다. */}
            <ArchiveVisual />

            <main className="inner" style={{ padding: '100px 0' }}>
                <ArchiveList />
            </main>

            <Footer />
        </div>
    );
};

export default Archive;
