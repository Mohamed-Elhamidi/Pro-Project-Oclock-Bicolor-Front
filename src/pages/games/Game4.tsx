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
    <div className='h-screen flex flex-col items-center'>
      {/* règle de jeu */}
      <div className='wrapper mx-24 my-9 
                    ring-8 ring--600 rounded-3xl 
                    border border-green-300 shadow-2xl shadow-blue-800'>
        <h2 className='static text-3xl font-bold text-center'>Speed Color — trouve la bonne couleur avant le chrono !</h2>
        <p className='text-xl text-white text-center'>1 point par bonne réponse, +1 si tu réponds en moins de 2 secondes.</p>
        <div className='text-white uppercase font-bold'>Règles du jeu</div>

      </div>
      <div className="text-white ring-8 ring-teal-600 shadow-2xl shadow-teal-700 w-full rounded-3xl border border-red-500 mt-10 min-[320px]:mt-4">
        <section className='flex flex-col items-center'>


          {roundNumber === 0 && (
            <button
              onClick={start}
              className="m-2 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-6 border-b-4 border-blue-700 hover:border-blue-500 rounded"
            >
              Commencer
            </button>
          )}

          {roundNumber > 0 && roundNumber <= 10 && (
            <div className="flex flex-col items-center">
              <div className="flex gap-2">
                <div className="m-2 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded">
                  Score: {score}
                </div>
                <div className="m-2 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded">
                  Tour: {roundNumber}/10
                </div>
                <div className="m-2 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded">
                  Temps: {elapsedSeconds.toFixed(1)}s
                </div>
              </div>

              <div
                className="border-double rounded-xl border-4 border-yellow-500 p-10 my-2 w-2/5 h-44 min-[320px]:h-20 min-[600px]:h-40 min-[600px]:w-40 shadow-lg shadow-yellow-700"
                style={{ backgroundColor: color }}
              ></div>

              <div className="grid min-[320px]:grid-cols-2">
                {options.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => submit(opt)}
                    className="m-2 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {roundNumber > 10 && (
            <div className="flex flex-col items-center my-4">
              <p className="text-white text-2xl font-bold">Score final : {score} points</p>
              <button
                onClick={start}
                className="m-2 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-6 border-b-4 border-blue-700 hover:border-blue-500 rounded"
              >
                Rejouer
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default Game4