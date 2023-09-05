import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import { RootStateI } from '../../store/CreateStore'

export default function Game3() {
  const [round, setRound] = useState<number>(0)
  const [score, setScore] = useState<number>(0)
  const [answers, setAnswers] = useState<{ hex: string, name: string }[]>([])
  const [question, setQuestion] = useState<string>("")
  const [correctAnswer, setCorrectAnswer] = useState<string>()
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
      answer: string
    } = await response.json();
    console.log(data)
    setAnswers(data.options)
    setQuestion(data.color)
    setCorrectAnswer(data.answer)

  }

  //j'envoie le scoretotal pour le game/3 à la BDD
  async function postScoredata() {
    if (!token) {
      return
    }
    const data = { score, 'id_jeu': 3 }
    const responseScore: Response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/score `, {// url API
      method: 'POST',// method HTTP
      headers: { // headers
        'Content-Type': 'application/json',// type de contenu,
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    })

    if (!responseScore.ok) {
      throw new Error(`HTTP error! Status: ${responseScore.status}`); // -?
    }

    const dataScore = await responseScore.json()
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

  function submit(answers: string) {
    if (answers === correctAnswer) {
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

  function submitScoreFinal() {
    postScoredata()
    setRound(0)
    setScore(0)
  }

  const navigate = useNavigate();
  if (!token) {
    return <Navigate to="/error" />
  }

  return (
    <div className='flex flex-col gap -4'>
      <button type='button' className='text-white' onClick={start}> Start </button>


      {round < 10 && <div className='flex flex-col pt-20 gap-4'>
        <div className='hexa-question text-white text-center rounded-full border-2 
                                        border-primary-100 px-6 pb-[6px]
                                        w-1/3 
                                         text-xs'> {question}</div>
        <div>
          {answers.map(function (data) {
            //console.log(data)
            return (
              <button key={data.hex} type='button'
                style={{ backgroundColor: `${data.hex}` }}
                onClick={() => submit(data.hex)}
                className=' border-double rounded-lg border-4 
              border-blue-500  p-10 my-2 h-44'>
                <div className='question' > "it's the right answer" </div>
              </button>)
          })}
        </div>
      </div>}
      {round === 10 && <button type='button' onClick={submitScoreFinal}
        className='relative inline-flex items-center justify-center 
                    p-4 px-5 py-3 overflow-hidden font-medium 
                    text-indigo-600 transition duration-300 ease-out 
                    rounded-full shadow-xl group hover:ring-1 hover:ring-purple-500'>
        <span className="absolute inset-0 w-full h-full bg-gradient-to-br 
                        from-blue-600 via-purple-600 to-pink-700"></span>
        <span className="absolute bottom-0 right-0 block w-64 h-64 mb-32 mr-4 
                          transition duration-500 origin-bottom-left transform rotate-45 
                          translate-x-24 bg-pink-500 rounded-full opacity-30 
                          group-hover:rotate-90 ease"></span>
        <span className="relative text-white">Submit</span></button>}

      <div className="currentScore m-2 bg-blue-500 hover:bg-blue-400 
                                              text-white font-bold py-2 px-4 border-b-4 
                                              border-blue-700 hover:border-blue-500 rounded"> score round : {score}</div>
      <div className='m-2 bg-blue-500 hover:bg-blue-400 
                    text-white font-bold py-2 px-4 border-b-4 
                    border-blue-700 hover:border-blue-500 rounded'>round : {round}</div>
    </div>
  )
}

