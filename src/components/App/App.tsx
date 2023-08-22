import { Routes, Route } from 'react-router-dom';
import './App.scss';
import Home from '../../pages/home/Home';
import HighScore from '../../pages/highscore/HighScore';
import Profile from '../../pages/profile/Profile';
import Header from '../Header';
import Footer from '../Footer';
import Games from '../../pages/games/Games';
import Signup from '../../pages/signup/SignUp';
import SignIn from '../../pages/auth/Auth';
import Auth from '../../pages/auth/Auth';
import SignUp from '../../pages/signup/SignUp';

function App() {
  return (
    <>
      <div className="App">
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/highscore' element={<HighScore />} />
          <Route path='/games' element={<Games />} />
          <Route path='/auth' element={<Auth />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/profile' element={<Profile />} />
        </Routes>
        <Footer />
      </div>
    </>

  );
}

export default App;
