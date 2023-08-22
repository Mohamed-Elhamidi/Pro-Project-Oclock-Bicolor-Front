import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <main>
        <div className='game-contain d-flex'>
          <div className='gameList d-flex'>
            <div className='game'>game1</div>
            <div className='game'>game2</div>
            <div className='game'>game3</div>
          </div>
          <div className='rank'>ranking</div>
        </div>
      </main>
     

    </>

  )
}
