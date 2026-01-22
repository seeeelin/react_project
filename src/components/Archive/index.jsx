import Footer from '../../components/common/Footer';
import ArchiveVisual from '../../components/Archive/ArchiveVisual';
import ArchiveList from '../../components/Archive/ArchiveList'; // 추가
import './style.css';

const Archive = () => {
    return (
        <div className="archive_page">
            <ArchiveVisual />

            <main className="archive_main_content inner">
                <ArchiveList /> {/* 분리된 리스트 컴포넌트 조립 */}
            </main>

            <Footer />
        </div>
    );
};

export default Archive;
