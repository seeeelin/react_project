import Footer from '../../components/common/footer/Footer';
// import Header from '../../components/common/header/Header';
import Content1 from '../../components/home/winning/Winning';
import Content2 from '../../components/home/fairy/Fairy';
import Visual from '../../components/home/visual/Visual';
import './style.css';

const Home = () => {
    return (
        <>
            {/* <Header /> */}
            <Visual />

            <Content1 />
            <Content2 />

            <Footer />
        </>
    );
};

export default Home;
