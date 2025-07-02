import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { toastError, toastSuccess } from '@/utils/toast.utils';
import { useMutation } from '@tanstack/react-query';
import { BadgeDollarSign, ClipboardList, Repeat } from 'lucide-react';
import React from 'react'

const ResultsScreen = ({
  correctAnswers,
  totalQuestions,
  coinsEarned,
  onClaimCoins,
  onRetry,
  onBackToCategories,
  coinsClaimed,
  isSubmitting
}) => {

  // Calculate percentage score
  const scorePercentage = Math.round((correctAnswers / totalQuestions) * 100);

  // Determine message based on score
  let scoreMessage = '';
  if (scorePercentage >= 90) scoreMessage = 'Amazing!';
  else if (scorePercentage >= 70) scoreMessage = 'Great job!';
  else if (scorePercentage >= 50) scoreMessage = 'Good effort!';
  else scoreMessage = 'Keep practicing!';

  return (
    <Card className="backdrop-blur-sm rounded-xl p-6 md:p-8 w-full">
      <CardContent className="p-0">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 gradient-text">{scoreMessage}</h2>

          {/* Results Display */}
          <div className="my-8 py-6 px-6 rounded-xl border shadow-sm bg-muted/20">
            <div className="mb-8">
              <p className="text-gray-600 mb-3 font-medium">Your Score</p>
              <div className="text-6xl font-extrabold gradient-text mb-4">
                <span>{correctAnswers}</span>/<span>{totalQuestions}</span>
              </div>

              <div className="flex justify-center gap-x-10 mb-4">
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-1 font-medium">Correct</p>
                  <div className="text-xl font-bold text-emerald-600">{correctAnswers}</div>
                </div>
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-1 font-medium">Incorrect</p>
                  <div className="text-xl font-bold text-red-500">{totalQuestions - correctAnswers}</div>
                </div>
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-1 font-medium">Accuracy</p>
                  <div className="text-xl font-bold text-purple-600">{scorePercentage}%</div>
                </div>
              </div>
            </div>

            {/* Coins Earned */}
            <div className="p-5 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900 dark:to-yellow-900 rounded-lg inline-block border border-amber-200 shadow-sm">
              <p className="text-yellow-500 font-medium">Coins Earned</p>
              <div className="flex items-center justify-center gap-3 mt-2">
                <div className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center shadow-inner">
                  <span className="text-amber-600 text-lg font-bold"><BadgeDollarSign /></span>
                </div>
                <span className="text-3xl font-bold text-amber-600">{coinsEarned}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button
              onClick={onClaimCoins}
              variant="outline"
              color={coinsClaimed ? "emerald" : "indigo"}
              className={`text-base font-bold transition-all ${!coinsClaimed && 'bg-indigo-500 hover:from-purple-700 hover:to-indigo-700 animate-pulse'} glow-effect rounded-xl`}
              disabled={coinsClaimed}
              isLoading={isSubmitting}
            >
              {coinsClaimed ? '✓ Claimed!' : <div className="flex items-center justify-center gap-2"><BadgeDollarSign className='text-amber-400' /> Claim Coins</div>}
            </Button>

            {/* <Button
              onClick={onRetry}
              variant="outline"
              borderColor="green"
              className="border-2 font-bold transition-all glow-effect rounded-xl"
              disabled={isSubmitting}
            >
              <Repeat /> Play Again
            </Button> */}

            <Button
              onClick={onBackToCategories}
              variant="outline"
              borderColor="gray"
              className="border-2 font-bold transition-all glow-effect rounded-xl"
              disabled={isSubmitting}
            >
              <ClipboardList /> Categories
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ResultsScreen
