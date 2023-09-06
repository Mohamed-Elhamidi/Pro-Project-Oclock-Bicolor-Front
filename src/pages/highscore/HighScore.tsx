import React, { useEffect, useState } from 'react'

import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import { RootStateI } from '../../store/CreateStore';

//definition une type d'une variable ( ici est data)-- on a vu le tableau de data est tjrs formé
//en meme struture--
//HighScoreType est le nom qu'on peux choisir ou modifier
interface HighScoreType {
  id_user: { id: number, email: string, name: string },
  id_game: { id: number, name: string },
  nbPoints: number,
}

function HighScore() {
  //sécurisé la route de highscore avec token
  const token = useSelector((state: RootStateI) => state.global.token)
  const [highscoreData, setHighscoreData] = useState<HighScoreType[]>([])
  const [searchUserId, setSearchUserId] = useState<string>("")
  const [searchGameId, setSearchGameId] = useState<string>("")

  //on fait un call API afin de Récuperer tous les scores
  async function getScoreData() {
    if (!token) {
      return
    }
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
    const data: HighScoreType[] = await response.json()
    setHighscoreData(data)
    
    console.log(data)

  }

  async function getHighscoreByUserId() {
    if (!token) {
      return
    }
    const response: Response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/score/${searchUserId}/user`, {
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
    const data: HighScoreType[] = await response.json()
    setHighscoreData(data)


  }

  async function getGameById() {
    if (!token) {
      return
    }
    const response: Response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/score/${searchGameId}/game`, {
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
    const data: HighScoreType[] = await response.json()
    setHighscoreData(data)

  }

  function renderHighscoreRow(row: HighScoreType, index: number) {

    return (<div className="flex items-center justify-between 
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
          <div className="text-white text-xs xl:text-md font-semibold">{row.id_user.email}</div>
        </div>
        <div className="flex flex-col gap-1 leading-none">
          <div className="text-xs font-semibold text-white opacity-50">Game</div>
          <div className="text-white font-semibold text-xs xl:text-md">{row.id_game.name}</div>
        </div>
        <div className="flex flex-col gap-1 leading-none">
          <div className="text-xs font-semibold text-white opacity-50">Score</div>
          <div className="text-white font-semibold text-xs xl:text-md">{row.nbPoints}</div>
        </div>
      </div>
      <div>
        <div className="flex flex-col gap-1 leading-none text-right">
          <div className="text-xs font-semibold text-white opacity-50">Position</div>
          <div className="text-white text-xs xl:text-md font-semibold">{index + 1}</div>
        </div>
      </div>
    </div>)
  }
  //je veux afficher le name , adress mail, et le score de chaque user
  //chaque user, je veux aussi afficher le jeu et le score de ce jeu
  //je veux trié le plus haut score dans le 1er classment (jeux melange)
  //je veux trié le plus haut score d'1 jeu dans le classement
  //je veux chercher un user ( avec les scores de tou les jeux qu'il joue)
  //je veux chercher un jeu (avec le classement de tous les joueur)

  //useEffect utilise pour chaque rechargement de la page
  useEffect(() => {
    getScoreData()

  }, [])


  const navigate = useNavigate();
  if (!token) {
    return <Navigate to="/error" />
  }

  return (
    <div className="w-full xl:w-2/3 flex flex-col gap-4">

      <div className="flex justify-between items-center">
        <div className="flex gap-1 items-center">
          <div className="font-semibold text-white text-lg">Classement des joueurs</div>
        </div>

        <div className="flex gap-1 items-center">
          <div className="font-semibold text-white text-lg">Recheche un joueur</div>
          <input type="text" value={searchUserId} onChange={(e) => setSearchUserId(e.target.value)} />
          <button type='button' className='text-white' onClick={getHighscoreByUserId}>Recheche</button>
        </div>

        <div className="flex gap-1 items-center">
          <div className="font-semibold text-white text-lg">Recheche un jeu</div>
          <input type="text" value={searchGameId} onChange={(e) => setSearchGameId(e.target.value)} />
          <button type='button' className='text-white' onClick={getGameById}>Recheche</button>
        </div>

      </div>
      <div className="w-full flex flex-col gap-4">
        {highscoreData.length > 0 && highscoreData.map((row, index) => renderHighscoreRow(row, index))}

      </div>
    </div>

  )
}

export default HighScore;