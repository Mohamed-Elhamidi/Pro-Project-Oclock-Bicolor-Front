import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import { RootStateI } from '../../store/CreateStore'

export default function Game2() {
  const [score, setScore] = useState<number>(0)
  const [round, setRound] = useState<number>(0)
  const [hexa, setHexa] = useState<string>("")
  const [correctAnswer, setCorrectAnswer] = useState<string>("")
  const [answers, setAnswers] = useState<string[]>([])
  const token = useSelector((state: RootStateI) => state.global.token)

  async function getGamedata() {
    if (!token) {
      return
    }
    const response: Response = await fetch(

      `${import.meta.env.VITE_API_URL}/api/game/1`, {// url API
      method: 'GET',// method HTTP
      headers: { // headers
        'Content-Type': 'application/json',// type de contenu,
        'Authorization': `Bearer ${token}`
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`); // -?
    }

    const data: { options: string[], color: string, answer: string } = await response.json();
    setHexa(data.color)
    setAnswers(data.options)
    setCorrectAnswer(data.answer)
  }
  function start() {
    setRound(0);// cette fonction est simplement donner la variable `round = 0`
    setScore(0);// cette fonction est simplement donner la variable `score = 0`
    startRound();//démarrer chaque tour du jeu en générant une nouvelle couleur hexadécimale à deviner
  }

  function startRound() {
    setRound(round + 1);
    getGamedata()
  }

  function submit(answer: string) {
    if (answer === hexa) {
      setScore(score + 1)
    }
    if (round < 10) {
      startRound()
    } else {
      setRound(0)
      setHexa("")
      setAnswers([])
    }
  }

  const navigate = useNavigate();
  if (!token) {
    return <Navigate to="/error" />
  }

  return (
    <div className="game1 text-white text-2xl">
      <div className="roundID">
        {round === 0 && <button className="startgame1" onClick={start}> Start </button>}

        <div className="currentScore">
          score round : {score} </div>

        <div>round:{round}</div>

        <div className="question" style={{ backgroundColor: `${hexa}` }} >couleur random here</div>

        <div className="reponse">
          {answers.map(function (data) {
            return (
              <button type="button" className="btn btn-outline-primary" key={data} onClick={() => submit(data)}  >
                {data}
              </button>
            )
          })}
        </div>
      </div>
      <div>ranking Game 1</div>
    </div>
  )
}

