import { useEffect, useState } from "react"
import "./Game.scss"


export default function Game1() {
  const [score, setScore] = useState<number>(0)
  const [round, setRound] = useState<number>(0)
  const [hexa, setHexa] = useState<string>("")
  const [answers, setAnswers] = useState<string[]>([])
  const colorSubmit = (e: any) => {
    e.preventDefault()
    console.log(hexa)
  }

  function GenerateRandomHex() {
    const hexaCode = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += hexaCode[Math.floor(Math.random() * 16)];
    }
    return color;
  }
  // Commencer le jeu en cliquant le bouton START
  function start() {
    setRound(0);
    setScore(0);
    startRound();
  }
  //   compteur Round va commencer 1/10 et le compter Timer va s'ecouler

  function startRound() {
    setRound(round + 1);
    const colors = []
    for (let i = 0; i < 4; i++) {
      colors.push(GenerateRandomHex());
    }
    setHexa(colors[Math.floor(Math.random() * 4)]);
    setAnswers(colors);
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

  return (
    <div className="game1">
      {round === 0 && <button className="startgame1" onClick={start}> Start </button>}

      <div className="roundID">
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

        <div className="currentScore">
          score round : {score}

        </div>
        <div>round:{round}</div>
 
      </div>
    </div>
  )
}