import { BrowserRouter, Route, Routes } from 'react-router';
import Header from 'organisms/Header';
import HomePage from 'routes/HomePage';
import AboutPage from 'routes/AboutPage';
import PlayersPage from 'routes/PlayersPage';

const Router = () => (
  <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/players" element={<PlayersPage />} />
    </Routes>
  </BrowserRouter>
);

export default Router;
