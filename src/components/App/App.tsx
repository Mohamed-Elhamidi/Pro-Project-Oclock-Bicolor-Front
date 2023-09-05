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
      <div className=''>
        <Header />

        <div className='flex flex-col bg-slate-900 h-screen '>

          <div className='flex-1 p-2 container mx-auto'>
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
            </Routes>
          </div>

          <div className='relative'>

            <div className='relative bg-slate-600  border border-slate-500'>
              <div className="absolute left-0 right-0 bottom-0  rounded-lg p-4  bg-slate-800 bg-opacity-75 backdrop-filter backdrop-blur-sm filters m-4">
                <div className="flex justify-between items-center text-white">
                  <div className='font-bold text-4xl text-white title'>
                    Bicolor
                  </div>
                  <div className='text-xs font-semibold'>© 2023 Bicolor. Tous droits réservés.</div>
                  <div className='flex gap-4'>
                    <button><svg className='w-6 h-6 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12.001 2C6.47813 2 2.00098 6.47715 2.00098 12C2.00098 16.9913 5.65783 21.1283 10.4385 21.8785V14.8906H7.89941V12H10.4385V9.79688C10.4385 7.29063 11.9314 5.90625 14.2156 5.90625C15.3097 5.90625 16.4541 6.10156 16.4541 6.10156V8.5625H15.1931C13.9509 8.5625 13.5635 9.33334 13.5635 10.1242V12H16.3369L15.8936 14.8906H13.5635V21.8785C18.3441 21.1283 22.001 16.9913 22.001 12C22.001 6.47715 17.5238 2 12.001 2Z"></path></svg></button>
                    <button><svg className='w-6 h-6 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12.001 2C6.47813 2 2.00098 6.47715 2.00098 12C2.00098 16.9913 5.65783 21.1283 10.4385 21.8785V14.8906H7.89941V12H10.4385V9.79688C10.4385 7.29063 11.9314 5.90625 14.2156 5.90625C15.3097 5.90625 16.4541 6.10156 16.4541 6.10156V8.5625H15.1931C13.9509 8.5625 13.5635 9.33334 13.5635 10.1242V12H16.3369L15.8936 14.8906H13.5635V21.8785C18.3441 21.1283 22.001 16.9913 22.001 12C22.001 6.47715 17.5238 2 12.001 2Z"></path></svg></button>
                    <button><svg className='w-6 h-6 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12.001 2C6.47813 2 2.00098 6.47715 2.00098 12C2.00098 16.9913 5.65783 21.1283 10.4385 21.8785V14.8906H7.89941V12H10.4385V9.79688C10.4385 7.29063 11.9314 5.90625 14.2156 5.90625C15.3097 5.90625 16.4541 6.10156 16.4541 6.10156V8.5625H15.1931C13.9509 8.5625 13.5635 9.33334 13.5635 10.1242V12H16.3369L15.8936 14.8906H13.5635V21.8785C18.3441 21.1283 22.001 16.9913 22.001 12C22.001 6.47715 17.5238 2 12.001 2Z"></path></svg></button>
                    <button><svg className='w-6 h-6 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12.001 2C6.47813 2 2.00098 6.47715 2.00098 12C2.00098 16.9913 5.65783 21.1283 10.4385 21.8785V14.8906H7.89941V12H10.4385V9.79688C10.4385 7.29063 11.9314 5.90625 14.2156 5.90625C15.3097 5.90625 16.4541 6.10156 16.4541 6.10156V8.5625H15.1931C13.9509 8.5625 13.5635 9.33334 13.5635 10.1242V12H16.3369L15.8936 14.8906H13.5635V21.8785C18.3441 21.1283 22.001 16.9913 22.001 12C22.001 6.47715 17.5238 2 12.001 2Z"></path></svg></button>
                  </div>
                </div>
              </div>
              <img className='h-32 w-full object-cover' src="https://www.xtrafondos.com/wallpapers/lauren-fortnite-11187.jpg" alt="" />
              <div className='absolute left-0 top-0 bottom-0 right-0 w-full h-full flex gap-4 justify-center items-center flex-col'>


              </div>
            </div>
          </div>

        </div>
        {/* <Footer /> */}

      </div>
    </>

  );
}

export default App;
