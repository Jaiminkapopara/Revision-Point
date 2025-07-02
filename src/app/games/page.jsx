"use client"

import useGameState from '@/hooks/useGameState';
import React, { useState } from 'react'
import CategorySelector from './components/CategorySelector';
import GameScreen from './components/GameScreen';
import ResultsScreen from './components/ResultsScreen';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateCoinsHistory } from '@/services/coins.services';
import { toastError, toastSuccess } from '@/utils/toast.utils';
import { QUERY_KEYS } from '@/utils/constants/query-keys';
import ReactSelect from '@/components/ui/react-select/react-select';
import { GAME_LEVEL } from './utils/constants';

const Games = () => {

  const queryclient = useQueryClient();

  const [level, setLevel] = useState(GAME_LEVEL[0]);

  const {
    state,
    setState,
    selectCategory,
    selectAnswer,
    claimCoins,
    resetGame,
    goToCategories,
    calculateCoins
  } = useGameState({ minRange: level.minRange, maxRange: level.maxRange });

  const updateCoinHistoryMutation = useMutation({
    mutationFn: updateCoinsHistory,
    onSuccess: () => {
      toastSuccess("Coins updated successfully");
      queryclient.invalidateQueries({ queryKey: QUERY_KEYS.COIN_DETAILS });
      setState((prev) => ({
        ...prev,
        screen: "category",
      }))
    },
    onError: (error) => {
      toastError("Error updating coins history", error);
    }
  })

  const handleCoinClaim = () => {
    updateCoinHistoryMutation.mutate({ body: { coins: calculateCoins(), transaction_type: 'earn', source: 'game', paper_group_id: null } });
  }

  return (
    <div className=" min-h-screen w-full">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex flex-col items-center justify-center relative">
          {/* Game Title */}
          <h1 className="text-4xl md:text-6xl font-extrabold gradient-text mb-8 text-center tracking-wide">
            Math Sprint
          </h1>

          <div className='absolute top-0 right-0'>
            <ReactSelect
              className="w-40"
              options={GAME_LEVEL}
              placeholder=""
              value={GAME_LEVEL.find((option) => option.value === level.value)}
              onChange={(option) => {
                setLevel(option)
              }}
            />
          </div>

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
                onClaimCoins={handleCoinClaim}
                onRetry={resetGame}
                onBackToCategories={goToCategories}
                coinsClaimed={state.coinsClaimed}
                isSubmitting={updateCoinHistoryMutation.isLoading}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Games
