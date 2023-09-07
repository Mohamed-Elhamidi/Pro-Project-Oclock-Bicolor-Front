import { Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.scss';
import Home from '../../pages/home/Home';
import HighScore from '../../pages/highscore/HighScore';
import Profile from '../../pages/profile/Profile';
import Header from '../Header';
import Footer from '../Footer';
import Auth from '../../pages/auth/Auth';
import SignUp from '../../pages/auth/SignUp';
import Game1 from '../../pages/games/Game1';
import Game2 from '../../pages/games/Game2';
import Game3 from '../../pages/games/Game3';
import Error from '../../pages/auth/error';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { setToken, setUser } from '../../store/global';
import Cookies from 'js-cookie';
import GameList from '../../pages/games/GameList';
import { useSelector } from 'react-redux';
import { RootStateI } from '../../store/CreateStore';
import Legal_Notice from '../../pages/legal_Notice/Legal_Notice';


function App() {
  const dispatch = useDispatch()
  const [errorMessage, setErrorMessage] = useState<string>("");
  const token = useSelector((state: RootStateI) => state.global.token)
  const user = useSelector((state: RootStateI) => state.global.user)

  //console.log(token)
  useEffect(() => {
    const token = Cookies.get('token')

    if (token) {
      dispatch(setToken(token))
    }
    //recuperer user dans Cookies
    const user = Cookies.get('user')
    if (user) {
      //console.log(token)
      const data = JSON.parse(user)
      const currentTime = Math.floor(Date.now() / 1000); //Date.now() : nombre de second compté de 1970 à presente
      if (data.exp && (data.exp <= currentTime)) {
        dispatch(setToken(null))
        Cookies.remove('token')
        dispatch(setUser(null))
        Cookies.remove('user')
      } else {
        dispatch(setUser(data))
      }
    }
  }, [])


  //efface le token quand token expire
  // useEffect(() => {
  //   const user = Cookies.get('user')

  //   if (user) {
  //     const data = JSON.parse(user)
  //     console.log(user, token)
  //     const currentTime = Math.floor(Date.now() / 1000); //Date.now() : nombre de second compté de 1970 à presente
  //     if (data.exp && (data.exp <= currentTime)) {
  //       dispatch(setToken(null))
  //       Cookies.remove('token')
  //       dispatch(setUser(null))
  //       Cookies.remove('user')
  //     }
  //   }
  // }, [user])



  return (
    <>
      <div className='bg-slate-800 '>

        <Header />


        <div className='flex-1 flex-col items-center justify-between 
                        p-2 container mx-auto bg-slate-800 h-screen'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/highscore' element={<HighScore />} />
            <Route path='/games' element={<GameList />} />
            <Route path='/game1' element={<Game1 />} />
            <Route path='/game2' element={<Game2 />} />
            <Route path='/game3' element={<Game3 />} />
            <Route path='/auth' element={<Auth />} />
            <Route path='/signup' element={<SignUp />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/error' element={<Error />} ></Route>
            <Route path='/legal_Notice' element={<Legal_Notice />} ></Route>
          </Routes>
        </div>


        <Footer />
      </div>
    </>

  );
}

export default App;
