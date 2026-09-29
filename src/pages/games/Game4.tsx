import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { RootStateI } from "../../store/CreateStore"

function Game4() {
  const [color, setColor] = useState<string>("")
  const [options, setOptions] = useState<string[]>([])
  const [roundId, setRoundId] = useState<number | null>(null)
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0)
  const [score, setScore] = useState<number>(0)
  const [roundNumber, setRoundNumber] = useState<number>(0)
  const [isRunning, setIsRunning] = useState<boolean>(false)

  const token = useSelector((state: RootStateI) => state.global.token)

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setElapsedSeconds(prev => prev + 0.1)
    }, 100)

    return () => clearInterval(interval)
  }, [isRunning])

  async function getQuestion() {


    if (!token) {
      return
    }
    //je recupere la logique de game/4 avec call API
    const response: Response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/game/4`, {// url API
      method: 'GET',// method HTTP
      headers: { // headers
        'Content-Type': 'application/json',// type de contenu,
        'Authorization': `Bearer ${token}`
      },
    })

    const data: {
      options: string[],
      color: string,
      roundId: number
    } = await response.json();
    setColor(data.color)
    setOptions(data.options)
    setRoundId(data.roundId)
    // On remet le chrono à zéro 
    setElapsedSeconds(0)
    // On démarre le chrono 
    setIsRunning(true)

    // à toi : reprends le modèle de getGamedata() dans Game1.tsx
    // différences : l'adresse est /api/game/4, et il faut remplir
    // color, options ET roundId (pas correctAnswer, on l'a supprimée)
    // + il faut remettre elapsedSeconds à 0 et démarrer le chrono (isRunning à true)
  }

  function start() {
    setRoundNumber(0)
    setScore(0)
    getQuestion()
    setRoundNumber(1)
  }

  async function submit(answer: string) {
    setIsRunning(false)

    // à toi : envoyer un POST vers /api/game/4/answer
    // avec le token dans les headers (comme dans getGamedata),
    // et un body JSON contenant { roundId, answer }
    // indice : fetch(url, { method: "POST", headers: {...}, body: JSON.stringify({...}) })

    // à toi : lire la réponse JSON, et si data.points > 0,
    // ajouter data.points au score (setScore)
    if (!token || roundId === null) {
      return
    }
    const response: Response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/game/4/answer`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          roundId: roundId,
          answer: answer,
        }),

      }
    )
    const data: {
      correct: boolean
      points: number
    } = await response.json()

    if (data.points > 0) {
      setScore(prev => prev + data.points)
    }

    if (roundNumber < 10) {
      setRoundNumber(roundNumber + 1)
      getQuestion()
    }
    else {
      setRoundNumber(11)
    }
  }

  return (
    <div className="flex flex-col items-center p-8">
      {roundNumber === 0 && (
        <button onClick={start} className="bg-blue-500 text-white px-4 py-2 rounded">
          Commencer
        </button>
      )}

      {roundNumber > 0 && roundNumber <= 10 && (
        <div className="flex flex-col items-center gap-4">
          <p>Round {roundNumber} / 10</p>
          <p>Temps : {elapsedSeconds.toFixed(1)}s</p>
          <div className="w-32 h-32" style={{ backgroundColor: color }}></div>
          <div className="grid grid-cols-2 gap-2">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => submit(opt)}
                className="border px-4 py-2 rounded"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {roundNumber > 10 && (
        <p>Score final : {score} points</p>
      )}
    </div>
  )
}

export default Game4