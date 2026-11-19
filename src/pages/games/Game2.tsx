import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import { RootStateI } from '../../store/CreateStore'
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';

export default function Game2() {
  const [round, setRound] = useState<number>(0)
  const [score, setScore] = useState<number>(0)

  const [colorList, setColorList] = useState<string[]>([])
  const [questionList, setQuestionList] = useState<string[]>([])
  const [answerList, setAnswerList] = useState<string[]>([])

  const token = useSelector((state: RootStateI) => state.global.token)

  async function getGamedata() {
    if (!token) {
      return
    }
    const response: Response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/game/2`, {// url API
      method: 'GET',// method HTTP
      headers: { // headers
        'Content-Type': 'application/json',// type de contenu,
        'Authorization': `Bearer ${token}`
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`); // -?
    }

    const data: { colors: string[] } = await response.json();

    setColorList(data.colors)
    randomColors(data.colors)

  }

  //j'envoie le scoretotal pour le game/3 à la BDD
  async function postScoredata() {
    if (!token) {
      return
    }
    const data = { score, 'id_jeu': 2 }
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
    const emptyArray = new Array(10).fill('')
    setAnswerList(emptyArray)
    setRound(0);// cette fonction est simplement donner la variable `round = 0`
    setScore(0);// cette fonction est simplement donner la variable `score = 0`
    startRound();//démarrer chaque tour du jeu en générant une nouvelle couleur hexadécimale à deviner
  }

  function startRound() {
    if (round < 10) {
      setRound(round + 1);
    } else {
      setRound(11)
    }
    getGamedata()
  }

  //je veux melanger les couleurs depuis etat initial "colorsInitial = colors"
  // Mélangez les couleurs au départ
  function randomColors(dataColorList: string[]) {
    const newList = [...dataColorList]
    for (let i = newList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newList[i], newList[j]] = [newList[j], newList[i]];
    }
    setQuestionList(newList);
  }


  function arraysAreEqual(arr1: string[], arr2: string[]) {
    if (arr1.length !== arr2.length) {
      return false;
    }

    return arr1.every((element, index) => element === arr2[index]);
  }
  function submit() {
    if (arraysAreEqual(colorList, questionList)) {
      setScore(score + 1)
    }
    startRound()
  }

  function submitScoreFinal() {
    postScoredata()
    setRound(0)
    setScore(0)
  }

  //je vais utilisé les table de questtionList(random) et table de answerList(etat initial)

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const updatedColors = [...questionList];
    const [reorderedItem] = updatedColors.splice(result.source.index, 1);
    updatedColors.splice(result.destination.index, 0, reorderedItem);

    setQuestionList(updatedColors);
  };
  const navigate = useNavigate();
  if (!token) {
    return <Navigate to="/error" />
  }

  return (
    <div className='h-screen flex flex-col items-center'>
      <div className='wrapper mx-24 my-9 
                      ring-8 ring--600 rounded-3xl 
                      border border-green-300 shadow-2xl shadow-blue-800'>
        <div className='text-white uppercase font-bold'>Game 2-règle </div>
        <div className='text-white uppercase font-bold'>Game 2-règle </div>
        <h2 className='text-xl font-bold'>Remet les carrées dans l'ordre du plus clair au plus foncé!</h2>
        <div className='text-white uppercase font-bold'>Game 2-règle </div>
        <div className='text-white uppercase font-bold'>Game 2-règle </div>
      </div>
      <div className="game1 h-screen
                    text-white ring-8 ring-teal-600 
                      shadow-2xl shadow-teal-700 
                      w-full rounded-3xl border border-red-500 
                      mt-10 min-[320px]:mt-4">
        <section className='flex flex-col items-center pt-10'>
          <div className="leaf">
            <div>  <img src="http://www.pngmart.com/files/1/Fall-Autumn-Leaves-Transparent-PNG.png"
              height="75px" width="75px"></img>Bicolor</div>
            <div><img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Pictures-Collage-PNG.png"
              height="75px" width="75px"></img>O'clock</div>
            <div>  <img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Clip-Art-PNG.png"
              height="75px" width="75px" ></img></div>

          </div>

          <div className="leaf leaf1">
            <div>  <img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Clip-Art-PNG.png"
              height="75px" width="75px" ></img>Damien--Thomas</div>
            <div><img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Pictures-Collage-PNG.png"
              height="75px" width="75px"></img>Mug-O'clock</div>
            <div><img src="http://www.pngmart.com/files/1/Green-Leaves-PNG-File.png"
              height="75px" width="75px"></img>Vega-React</div>
          </div>

          <div className="leaf leaf2">
            <div><img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Pictures-Collage-PNG.png"
              height="75px" width="75px"></img></div>
            <div>  <img src="http://www.pngmart.com/files/1/Autumn-Fall-Leaves-Clip-Art-PNG.png"
              height="75px" width="75px" ></img></div>
            <div><img src="http://www.pngmart.com/files/1/Green-Leaves-PNG-File.png"
              height="75px" width="75px"></img>Vega</div>

          </div>
          <div className="roundID h-screen flex min-[1020px]:flex-col 
                          max-[1020px]:justify-between items-center gap-16 
                          min-[310px]:gap-1 max-[515px]:gap-6
                          min-[1020px]:pt-16 "
            style={{ zIndex: 999 }} >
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
                  onClick={start}> START
                </button>
              </div>}



            {round > 0 && round <= 10 && <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId="table1" direction={(window.screen.width < 1020) ? "vertical" : "horizontal"}>
                {(provided) => (
                  <div className='questions flex gap-2 max-[1020px]:flex-col'

                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    {questionList.map((question, index) => (
                      <Draggable
                        key={question + index}
                        draggableId={question}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <div style={{ backgroundColor: question }}
                              className="rounded-2xl w-20 mb-5
                                        max-[1020px]:w-11 max-[321px]:w-7
                                        h-16 max-[1020px]:h-11 max-[321px]:h-6
                                        border-2 
                                        border-primary-100 px-6 pb-[6px] pt-2">

                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  </div>
                )}
              </Droppable>
            </DragDropContext>}

            <div className='flex flex-col items-center'>
              {round > 0 && round <= 10 && <button type='button' onClick={submit}
                className='relative inline-flex items-center justify-center 
                        p-4 px-5 py-3 overflow-hidden 
                        text-indigo-600 transition duration-300 ease-out 
                        rounded-full shadow-xl group hover:ring-1 
                        hover:ring-purple-500
                        max-[1020px]:h-11'>
                <span className="absolute inset-0 w-full h-full bg-gradient-to-br 
                                          from-blue-600 via-purple-600 to-pink-700"></span>
                <span className="absolute bottom-0 right-0 block w-64 h-64 mb-32 mr-4 
                                            transition duration-500 origin-bottom-left transform rotate-45 
                                            translate-x-24 bg-pink-500 rounded-full opacity-30 
                                            group-hover:rotate-90 ease"></span>
                <span className="relative text-white">Valider</span>
              </button>}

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
                <span className="relative text-white">Valider le Score</span></button>}

              <div className="currentScore  w-28 m-2 min-[320px]:h-9
                          bg-blue-500 hover:bg-blue-400 
                          text-white font-bold py-2 px-4 border-b-4 
                          border-blue-700 hover:border-blue-500 rounded"> Score: {score}</div>
              <div className='currentScore w-28 m-2 min-[320px]:h-9
                          bg-blue-500 hover:bg-blue-400 
                          text-white font-bold py-2 px-4 border-b-4 
                          border-blue-700 hover:border-blue-500 rounded'>Tour : {Math.min(round, 10)}</div>
            </div>
          </div>
        </section>
      </div>


    </div>

  )
}

