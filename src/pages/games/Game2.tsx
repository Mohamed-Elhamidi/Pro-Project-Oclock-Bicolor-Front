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
  function start() {
    const emptyArray = new Array(10).fill('')
    setAnswerList(emptyArray)
    setRound(0);// cette fonction est simplement donner la variable `round = 0`
    setScore(0);// cette fonction est simplement donner la variable `score = 0`
    startRound();//démarrer chaque tour du jeu en générant une nouvelle couleur hexadécimale à deviner
  }

  function startRound() {
    setRound(round + 1);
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

  //je vais utilisé les table de questtionList(random) et table de answerList(etat initial)

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const updatedColors = [...questionList];
    const [reorderedItem] = updatedColors.splice(result.source.index, 1);
    updatedColors.splice(result.destination.index, 0, reorderedItem);

    setQuestionList(updatedColors);
  };
  // const navigate = useNavigate();
  // if (!token) {
  //   return <Navigate to="/error" />
  // }

  return (
    <div className="game1 flex flex-col items-center bg-slate-600  border border-slate-500">
      <button type='button' className='text-white' onClick={start}> Start </button>



      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="table1" direction="horizontal">
          {(provided) => (
            <div className='questions flex justify-center gap-2'
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {questionList.map((question, index) => (
                <Draggable
                  key={question}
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
                        className="text-white rounded-full border-2 
                                        border-primary-100 px-6 pb-[6px] pt-2 text-xs ">
                        {question}
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
            </div>
          )}
        </Droppable>
      </DragDropContext>


      <button type='button' className='text-white' onClick={submit}>submit</button>

      <div className="currentScore text-white"> score round : {score}</div>
      <div className='text-white'>round : {round}</div>
    </div>
  )
}

