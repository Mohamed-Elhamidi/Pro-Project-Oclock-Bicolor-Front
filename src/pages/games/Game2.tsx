import React from 'react'

export default function Game2() {
  return (
    <div className="game-page">
      <h1>Game ID</h1>
      <div className="game-contain d-flex">
        <div className="game-play">
          <div className="round-timer d-flex">
            <div className="round">ROUND 1/5</div>
            <div className="timer">TIMER</div>
          </div>
          <div className="color-display">COLOR APPEAR HERE</div>
          <input type="input" />
          <button className="start" type="button">START</button>
          <div className="round-score">Round score :</div>
          <div className="total-score">Total score :</div>
        </div>
        <div className="game-rule">
          <h2>How to play</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem veniam voluptatibus labore nihil ab quod non soluta eius delectus asperiores voluptate numquam quibusdam perferendis at, iusto illo ex doloremque molestiae?</p>
        </div>
      </div>
    </div>
  )
}

