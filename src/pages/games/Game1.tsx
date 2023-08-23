import { useState } from "react"
import "./Game.scss"


export default function Game1() {

  const [hexa, setHexa] = useState<string>("")
  const colorSubmit = (e: any) => {
    e.preventDefault()
    console.log(hexa)
  }

  return (
    <div className="game1">
      <button className="startgame1"> Start </button>

      <div className="roundID">
        <div className="question" style={{ backgroundColor: `${hexa}` }} >couleur random here</div>
        {/*test pour background-color*/}
        <input type="text" value={hexa} onChange={(e) => setHexa(e.target.value)} />
        <button type="button" onClick={colorSubmit}>color</button>

        <div className="reponse">
          <div className="reponse1">reponse1</div>
          <div className="reponse2">reponse2</div>
          <div className="reponse3">reponse3</div>
          <div className="reponse4">reponse4</div>
          <button> submit </button>
        </div>

        <div className="currentScore">
          score round id
          <input type="text" />
        </div>
        <div className="currentTimer"> timer round id
          <input type="text" />
        </div>

        {/*Apres submit une reponse, on doit afficher la question suivant???*/}
      </div>


    </div>
  )
}