import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import { RootStateI } from '../../store/CreateStore'

export default function Game3() {
  const [round, setRound] = useState<number>(0)
  const [score, setScore] = useState<number>(0)
  const [hexas, setHexas] = useState<string[]>([])
  const [question, setQuestion] = useState<string>("")

  function start() {
    setRound(0);
    setScore(0);
    startRound();
  }

  function GenerateRandomHex() {
    const hexaCode = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += hexaCode[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  function startRound() {
    setRound(round + 1)
    let colors = []
    for (let i = 0; i < 4; i++) {
      colors.push(GenerateRandomHex())
    }
    setHexas(colors)
    setQuestion(colors[Math.floor(Math.random() * 4)])
  }

  function submit(hexa: string) {
    if (hexa === question) {
      setScore(score + 1)
    }
    if (round < 10) {
      startRound()
    } else {
      setRound(0)
      setHexas([])
      setQuestion("")
    }
  }

  const token = useSelector((state: RootStateI) => state.global.token)
  const navigate = useNavigate();
  if (!token) {
    return <Navigate to="/error" />
  }
  return (
    <>
      <button type='button' onClick={start}> Start </button>


      {hexas.map(function (data) {
        return (<button type='button' style={{ backgroundColor: `${data}` }} key={data} onClick={() => submit(data)}> <div className='question' > Alors???? </div></button>)
      })}


      <div className='hexa-question'> {question}</div>

      <div className="currentScore"> score round : {score}</div>
      <div>round : {round}</div>
    </>
  )
}

