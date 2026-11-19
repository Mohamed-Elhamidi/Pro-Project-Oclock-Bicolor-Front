import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import { RootStateI } from '../../store/CreateStore'
import './Game.scss';

export default function Game1() {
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
    //je recupere la logique de game/1 avec call API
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

  //j'envoie le scoretotal pour le game/1 à la BDD
  async function postScoredata() {
    if (!token) {
      return
    }
    const data = { score, 'id_jeu': 1 }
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

  function submit(answer: string) {
    if (answer === hexa) {
      setScore(score + 1)
    }
    if (round < 10) {
      startRound()
    } else {
      setRound(11)
      setHexa("")
      setAnswers([])
    }
  }

  function submitScoreFinal() {
    postScoredata()
    setRound(0)
    setScore(0)
  }

  if (!token) {
    return <Navigate to="/error" />
  }

  return (
    <div className='h-screen flex flex-col items-center'>
      {/* regle de jeu */}
      <div className='wrapper mx-24 my-9 
                      ring-8 ring--600 rounded-3xl 
                      border border-green-300 shadow-2xl shadow-blue-800'>
        <div className='text-white uppercase font-bold'>Game 1-règle </div>
        <div className='text-white uppercase font-bold'>Game 1-règle </div>
        <h2 className='text-xl font-bold'>Trouve le code hexadécimal qui correspond à la couleur affichée</h2>
        <div className='text-white uppercase font-bold'>Game 1-règle </div>
        <div className='text-white uppercase font-bold'>Game 1-règle </div>
      </div>
      <div className="game1 text-white ring-8 ring-teal-600 
                      shadow-2xl shadow-teal-700 
                      w-full rounded-3xl border border-red-500 
                      mt-10 min-[320px]:mt-4">

        <section className='flex flex-col items-center '>
          <div className="leaf">
            <div>  <img src="http://www.pngmart.com/files/1/Fall-Autumn-Leaves-Transparent-PNG.png" height="75px" width="75px"></img>Bicolor</div>
            <div><img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Pictures-Collage-PNG.png" height="75px" width="75px"></img>O'clock</div>
            <div>  <img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Clip-Art-PNG.png" height="75px" width="75px" ></img></div>

          </div>

          <div className="leaf leaf1">
            <div>  <img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Clip-Art-PNG.png" height="75px" width="75px" ></img>Damien--Thomas</div>
            <div><img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Pictures-Collage-PNG.png" height="75px" width="75px"></img>Mug-O'clock</div>
            <div><img src="http://www.pngmart.com/files/1/Green-Leaves-PNG-File.png" height="75px" width="75px"></img>Vega-React</div>
          </div>

          <div className="leaf leaf2">
            <div><img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Pictures-Collage-PNG.png" height="75px" width="75px"></img></div>
            <div>  <img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Clip-Art-PNG.png" height="75px" width="75px" ></img></div>
            <div><img src="http://www.pngmart.com/files/1/Green-Leaves-PNG-File.png" height="75px" width="75px"></img>Vega</div>

          </div>

          <div className="roundID h-screen flex flex-col items-center " style={{ zIndex: 999 }} >
            {round === 0 &&
              <div className="b mx-auto h-16 w-64 flex justify-center items-center">

                <div className="i h-10 w-56 bg-gradient-to-br 
                from-yellow-300 to-red-600 items-center rounded-full 
                shadow-2xl cursor-pointer absolute overflow-hidden 
                transform hover:scale-x-110 hover:scale-y-105 
                transition duration-100 ease-out"
                onClick={start}>
                </div>
                <button className="startgame1 text-center 
                    text-white font-semibold z-10 "
                  onClick={start}
                > START
                </button>
              </div>}
            <div>
              <div className="currentScore m-2 min-[320px]:h-9
                          bg-blue-500 hover:bg-blue-400 
                          text-white font-bold py-2 px-4 border-b-4 
                          border-blue-700 hover:border-blue-500 rounded">Score:{score}
              </div>


              <div className='m-2 bg-blue-500 hover:bg-blue-400 min-[320px]:h-9
                    text-white font-bold py-2 px-4 border-b-4 
                    border-blue-700 hover:border-blue-500 rounded'>Tour:{Math.min(round, 10)}
              </div>
            </div>
            <div className="question border-double rounded-xl border-4 
                          border-yellow-500  p-10 my-2 w-2/5 h-44 
                          min-[320px]:h-20 
                          min-[600px]:h-40 min-[600px]:w-40 shadow-lg 
                          shadow-yellow-700"
              style={{ backgroundColor: `${hexa}` }} ></div>

            {round <= 10 && <div className="reponse grid  min-[320px]:grid-cols-2">
              {answers.map(function (data) {
                return (
                  <button type="button"
                    key={data}
                    className="m-2 bg-blue-500 hover:bg-blue-400 
                                  text-white font-bold py-2 px-4 border-b-4 
                                  border-blue-700 hover:border-blue-500 rounded
                                  "
                    onClick={() => submit(data)}  >
                    {data}
                  </button>
                )
              })}
            </div>}
            {round > 10 && <button type='button' onClick={submitScoreFinal}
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
              <span className="relative text-white">Valider</span></button>}
          </div>

        </section>
      </div>



    </div>



  )
}

