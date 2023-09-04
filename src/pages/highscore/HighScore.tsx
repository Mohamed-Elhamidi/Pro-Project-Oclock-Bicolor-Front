import React, { useEffect } from 'react'

import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import { RootStateI } from '../../store/CreateStore';


function HighScore() {
  //sécurisé la route de highscore avec token
  const token = useSelector((state: RootStateI) => state.global.token)


  //on fait un call API afin de recuperer le token des score de user
  async function getScoreData() {
    const response: Response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/score`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    }
    )
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`); // -?
    }
    const data: [{
      id_user: { id: number, email: string, name: string },
      id_game: { id: number, name: string },
      nbPoints: number
    }] = await response.json()

  }

  useEffect(() => {
    getScoreData()
  }, [])
  //const navigate = useNavigate();
  // if (!token) {
  //   return <Navigate to="/error" />
  // }

  return (
    <div className="w-full xl:w-2/3 flex flex-col gap-4">

      <div className="flex justify-between items-center">
        <div className="flex gap-1 items-center">
          <div className="font-semibold text-white text-lg">Classement des joueurs</div>
          <div className="text-white text-opacity-50">(199)</div>
        </div>
        <div className="px-2 py-1 border 
                      border-slate-800 rounded-lg font-bold uppercase text-xs 
                      bg-slate-400  
                      -rotate-3 hover:rotate-0 transition-all">
          Voir plus
        </div>

      </div>
      <div className="w-full flex flex-col gap-4">
        <div className="flex items-center justify-between 
                      bg-slate-800 p-2 rounded-lg border 
                      border-slate-700 ">
          <div className="flex items-center gap-4 xl:gap-16">
            <div className='cursor-pointer select-none'>
              <img src="https://i.pravatar.cc/300?id=16"
                className='h-12 w-12 rounded-full border-2 border-slate-900'
                alt="person" />
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Email</div>
              <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Score</div>
              <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-1 leading-none text-right">
              <div className="text-xs font-semibold text-white opacity-50">Position</div>
              <div className="text-white text-xs xl:text-md font-semibold">1</div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
          <div className="flex items-center gap-4 xl:gap-16">
            <div className='cursor-pointer select-none'>
              <img src="https://i.pravatar.cc/300?id=16"
                className='h-12 w-12 rounded-full border-2 border-slate-900'
                alt="person" />
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Email</div>
              <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Score</div>
              <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-1 leading-none text-right">
              <div className="text-xs font-semibold text-white opacity-50">Position</div>
              <div className="text-white text-xs xl:text-md font-semibold">1</div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
          <div className="flex items-center gap-4 xl:gap-16">
            <div className='cursor-pointer select-none'>
              <img src="https://i.pravatar.cc/300?id=16"
                className='h-12 w-12 rounded-full border-2 border-slate-900'
                alt="person" />
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Email</div>
              <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Score</div>
              <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-1 leading-none text-right">
              <div className="text-xs font-semibold text-white opacity-50">Position</div>
              <div className="text-white text-xs xl:text-md font-semibold">1</div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
          <div className="flex items-center gap-4 xl:gap-16">
            <div className='cursor-pointer select-none'>
              <img src="https://i.pravatar.cc/300?id=16"
                className='h-12 w-12 rounded-full border-2 border-slate-900'
                alt="person" />
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Email</div>
              <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Score</div>
              <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-1 leading-none text-right">
              <div className="text-xs font-semibold text-white opacity-50">Position</div>
              <div className="text-white text-xs xl:text-md font-semibold">1</div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
          <div className="flex items-center gap-4 xl:gap-16">
            <div className='cursor-pointer select-none'>
              <img src="https://i.pravatar.cc/300?id=16"
                className='h-12 w-12 rounded-full border-2 border-slate-900'
                alt="person" />
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Email</div>
              <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
            </div>
            <div className="flex flex-col gap-1 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">Score</div>
              <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-1 leading-none text-right">
              <div className="text-xs font-semibold text-white opacity-50">Position</div>
              <div className="text-white text-xs xl:text-md font-semibold">1</div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default HighScore;