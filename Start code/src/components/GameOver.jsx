import React from 'react'
import '../index.css'

export default function GameOver({player, onNewGame}) {
  return (
    <div>
      <section className='container'>
        <h2>Game Over!</h2>
        <h3>{player === "Draw" ? "It's a Draw!" : player + " has won!"}</h3>
        <button onClick={onNewGame}>New Game</button>
      </section>
    </div>
  )
}