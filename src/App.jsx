import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/common/header/Header';
import Home from './pages/home';
import Archive from './pages/Archive';
import Player from './pages/Player';

function App() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/archive" element={<Archive />} />
                <Route path="/player" element={<Player />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
