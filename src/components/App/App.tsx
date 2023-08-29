import { Routes, Route } from 'react-router-dom';
import './App.scss';
import Home from '../../pages/home/Home';
import HighScore from '../../pages/highscore/HighScore';
import Profile from '../../pages/profile/Profile';
import Header from '../Header';
import Footer from '../Footer';
import Games from '../../pages/games/Game1';
import Signup from '../../pages/signup/SignUp';
import SignIn from '../../pages/auth/Auth';
import Auth from '../../pages/auth/Auth';
import SignUp from '../../pages/signup/SignUp';
import Game1 from '../../pages/games/Game1';
import Game2 from '../../pages/games/Game2';
import Game3 from '../../pages/games/Game3';
import Error from '../../pages/auth/error';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { setToken, setUser } from '../../store/global';
import Cookies from 'js-cookie';
import Admin from '../../pages/Admin/Admin';

function App() {
  const dispatch = useDispatch()
  const [errorMessage, setErrorMessage] = useState<string>("");
  useEffect(() => {
    const token = Cookies.get('token')
    dispatch(setToken(token))
    //recuperer user dans Cookies
    const user = Cookies.get('user')
    if (user) {
      dispatch(setUser(JSON.parse(user)))
    }
  }, [])


  return (
    <>
      <div className="App">
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/highscore' element={<HighScore />} />
          <Route path='/game1' element={<Game1 />} />
          <Route path='/game2' element={<Game2 />} />
          <Route path='/game3' element={<Game3 />} />
          <Route path='/auth' element={<Auth />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/error' element={<Error />} ></Route>
          <Route path='/admin' element={<Admin />}></Route>
        </Routes>
        <Footer />
      </div>
    </>

  );
}

export default App;
