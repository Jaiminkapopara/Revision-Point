"use client"

import useGameState from '@/hooks/useGameState';
import React from 'react'
import CategorySelector from './components/CategorySelector';
import GameScreen from './components/GameScreen';
import ResultsScreen from './components/ResultsScreen';

const Games = () => {

  const { 
    state, 
    selectCategory, 
    selectAnswer, 
    claimCoins, 
    resetGame, 
    goToCategories,
    calculateCoins
  } = useGameState();

  return (
    <div className=" min-h-screen w-full">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex flex-col items-center justify-center">
          {/* Game Title */}
          <h1 className="text-4xl md:text-6xl font-extrabold gradient-text mb-8 text-center tracking-wide">
            Math Sprint
          </h1>
          
          {/* Game Screens */}
          <div className="w-full">
            {state.screen === 'category' && (
              <CategorySelector onSelectCategory={selectCategory} />
            )}
            
            {state.screen === 'game' && state.questions.length > 0 && (
              <GameScreen
                question={state.questions[state.currentQuestion]}
                questionNumber={state.currentQuestion + 1}
                totalQuestions={state.totalQuestions}
                timeRemaining={state.timeRemaining}
                onSelectAnswer={selectAnswer}
              />
            )}
            
            {state.screen === 'results' && (
              <ResultsScreen 
                correctAnswers={state.correctAnswers}
                totalQuestions={state.totalQuestions}
                coinsEarned={calculateCoins()}
                onClaimCoins={claimCoins}
                onRetry={resetGame}
                onBackToCategories={goToCategories}
                coinsClaimed={state.coinsClaimed}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Games
