import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { Navigate, redirect, useNavigate } from "react-router-dom"
import { RootStateI } from "../../store/CreateStore"
import "./Game.scss"

// Définition du composant React Game1:

export default function Game1() {

  // Utilisation de l'état (state) pour gérer les scores, les tours, le code hexadécimal, et les réponses
  //Cette ligne crée un état appelé `score` et une fonction setScore pour le mettre à jour. 
  // Au départ, score est défini à 0. Cela signifie que dans notre jeu, le score initial est de 0.
  const [score, setScore] = useState<number>(0)

  // pareil pour round ( signifie les 10 tours), 
  const [round, setRound] = useState<number>(0)

  // Au début, hexa est défini comme une chaîne vide (""). 
  // Cet état est utilisé pour stocker la couleur hexadécimale que les joueurs doivent deviner dans le jeu.
  // 
  const [hexa, setHexa] = useState<string>("")

  // Au début, answers est un tableau vide ([]). 
  // Il est utilisé pour stocker les différentes réponses possibles (codes Hexadecimal).
  const [answers, setAnswers] = useState<string[]>([])

  // La fonction start() est une fonction qui est utilisée pour démarrer le jeu.
  function start() {
    setRound(0);// cette fonction est simplement donner la variable `round = 0`
    setScore(0);// cette fonction est simplement donner la variable `score = 0`
    startRound();//démarrer chaque tour du jeu en générant une nouvelle couleur hexadécimale à deviner
  }

  // cette fonction est utilisée pour générer des codes hexadécimales aléatoires.
  function GenerateRandomHex() {
    //Le système hexadécimal est un système de numération positionnel en base 16. Il utilise ainsi 16 symboles, en général les chiffres arabes pour les dix premiers chiffres et les lettres A à F pour les six suivants (en majuscule ou minuscule).(source wiki)
    const hexaCode = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      //Math.random() fonction JS native pour generer 1 nombre aleatoire entre 0 et 1 (exemple 0,81425..) 
      //Math.floor()fonction JS native arrondit un nombre décimal vers le bas pour obtenir l'entier le plus proche
      color += hexaCode[Math.floor(Math.random() * 16)];
    }
    return color;
  }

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

  const token = useSelector((state: RootStateI) => state.global.token)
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
        <div className="text-white">
        <div className="question" style={{ backgroundColor: `${hexa}` }} >couleur random here</div>
        </div>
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
      <div className=" text-sm text-red-600 ">ranking Game 1</div>
    </div>
  )
}