import React from "react";
import Entity from "./Entity";
import Log from "./Log";
import GameOver from "./GameOver";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = React.useState(100);
  const [monsterHealth, setMonsterHealth] = React.useState(100);
  const [logs, setLogs] = React.useState([]);
  const [roundCount, setRoundCount] = React.useState(0);
  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  function attackHandler() {
    const getRandomDamageValueForPlayer = getRandomValue(5, 12);
    const getRandomDamageValueForMonster = getRandomValue(5, 12);
    
    const newMonsterHealth = Math.max(monsterHealth - getRandomDamageValueForPlayer, 0);
    const newPlayerHealth = Math.max(playerHealth - getRandomDamageValueForMonster, 0);
    
    setMonsterHealth(newMonsterHealth);
    setPlayerHealth(newPlayerHealth);
    setRoundCount(roundCount + 1);
    
    const newLogs = [
      createLogAttack(false, getRandomDamageValueForMonster),
      createLogAttack(true, getRandomDamageValueForPlayer),
      ...logs
    ];
    setLogs(newLogs);
  }
  
  function specialAttackHandler() {
    const getRandomDamageValueForPlayer = getRandomValue(8, 25);
    const getRandomDamageValueForMonster = getRandomValue(5, 12);
    
    const newMonsterHealth = Math.max(monsterHealth - getRandomDamageValueForPlayer, 0);
    const newPlayerHealth = Math.max(playerHealth - getRandomDamageValueForMonster, 0);
    
    setMonsterHealth(newMonsterHealth);
    setPlayerHealth(newPlayerHealth);
    setRoundCount(roundCount + 1);
    
    const newLogs = [
      createLogAttack(false, getRandomDamageValueForMonster),
      createLogAttack(true, getRandomDamageValueForPlayer),
      ...logs
    ];
    setLogs(newLogs);
  }
  
  function healHandler() {
    const getRandomDamageValueForMonster = getRandomValue(5, 12);
    const getRandomHealValue = getRandomValue(8, 15);
    
    const healthAfterMonsterDamage = playerHealth - getRandomDamageValueForMonster;
    const healthAfterHeal = healthAfterMonsterDamage + getRandomHealValue;
    const newPlayerHealth = Math.min(Math.max(healthAfterHeal, 0), 100);
    const newMonsterHealth = monsterHealth;
    
    setPlayerHealth(newPlayerHealth);
    setMonsterHealth(newMonsterHealth);
    setRoundCount(roundCount + 1);
    
    const newLogs = [
      createLogAttack(true, getRandomDamageValueForMonster),
      createLogHeal(getRandomHealValue),
      ...logs
    ];
    setLogs(newLogs);
  }
  
  function killYourself() {
    setPlayerHealth(0);
    setRoundCount(roundCount + 1);
    
    const newLogs = [
      {
        isPlayer: true,
        isDamage: true,
        text: " takes 100 damages"
      },
      ...logs
    ];
    setLogs(newLogs);
  }

  function newGameHandler() {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setRoundCount(0);
  }

  // ----------------------------------------------------------------------------------------------------------
  // CHECK GAME OVER
  // ----------------------------------------------------------------------------------------------------------
  const gameOver = playerHealth <= 0 || monsterHealth <= 0;
  const isDraw = playerHealth <= 0 && monsterHealth <= 0;
  let winner = "Player";
  
  if (isDraw) {
    winner = "Draw";
  } else if (playerHealth <= 0) {
    winner = "Monster";
  }

  const specialAvailable = roundCount > 0 && roundCount % 3 === 0 && !gameOver;
  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      <Entity entityHealth={playerHealth} entity="Your" />
      <Entity entityHealth={monsterHealth} entity="Monster"/>
      
      {!gameOver && (
        <section id="controls">
          <button onClick={attackHandler}>ATTACK</button>
          <button onClick={specialAttackHandler} disabled={!specialAvailable}>SPECIAL !</button>
          <button onClick={healHandler}>HEAL</button>
          <button onClick={killYourself}>KILL YOURSELF</button>
        </section>
      )}
      
      {gameOver && <GameOver player={winner} onNewGame={newGameHandler} />}
      <Log logs={logs} />
    </>
  );
}

export default Game;