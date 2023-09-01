import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import { RootStateI } from '../../store/CreateStore'

export default function Game3() {
  const [round, setRound] = useState<number>(0)
  const [score, setScore] = useState<number>(0)
  const [answers, setAnswers] = useState<{ hex: string, name: string }[]>([])
  const [question, setQuestion] = useState<string>("")
  const [correctAnswer, setCorrectAnswer] = useState<string[]>([])
  const token = useSelector((state: RootStateI) => state.global.token)

  async function getGamedata() {
    if (!token) {
      return
    }
    const response: Response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/game/3`, {// url API
      method: 'GET',// method HTTP
      headers: { // headers
        'Content-Type': 'application/json',// type de contenu,
        'Authorization': `Bearer ${token}`
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`); // -?
    }

    const data: {
      options: [{ hex: string, name: string }],
      color: string,
      answer: string[]
    } = await response.json();
    const nameQuestion = ""

    setAnswers(data.options)
    setQuestion(data.color)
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
    if (answer === question) {
      setScore(score + 1)
    }
    if (round < 10) {
      startRound()
    } else {
      setRound(0)
      setQuestion("")
      setAnswers([])
    }
    console.log(correctAnswer)
  }

  

  // const navigate = useNavigate();
  // if (!token) {
  //   return <Navigate to="/error" />
  // }

  return (
    <>
      <button type='button' className='text-white' onClick={start}> Start </button>

      <div className='hexa-question text-white'> {correctAnswer}</div>

      {answers.map(function (data) {
        //console.log(data)
        return (
          <button type='button'
            style={{ backgroundColor: `${data.hex}` }}
            key={data.hex} onClick={() => submit(data.hex)}>
            <div className='question' > "je suis la bonne question" </div>
          </button>)
      })}

      <div className="currentScore text-white"> score round : {score}</div>
      <div className='text-white'>round : {round}</div>
    </>
  )
}

