import { generateQuestions } from '@/lib/mathQustions';
import React, { useEffect, useRef, useState } from 'react'

const useGameState = () => {

    const [state, setState] = useState({
        screen: 'category',
        category: null,
        questions: [],
        currentQuestion: 0,
        correctAnswers: 0,
        timeRemaining: 10,
        totalQuestions: 10,
        isTimerRunning: false,
        coinsClaimed: false
    });

    const timerRef = useRef(null);

    // Handle category selection
    const selectCategory = (category) => {
        const questions = generateQuestions(category, state.totalQuestions);
        setState({
            ...state,
            screen: 'game',
            category,
            questions,
            currentQuestion: 0,
            correctAnswers: 0,
            timeRemaining: 10,
            isTimerRunning: true,
            coinsClaimed: false
        });
    };

    // Handle answer selection
    const selectAnswer = (selectedAnswer) => {
        // Stop the timer
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }

        const currentQuestion = state.questions[state.currentQuestion];
        const isCorrect = selectedAnswer === currentQuestion.answer;

        // Update correct answers count
        if (isCorrect) {
            setState(prev => ({
                ...prev,
                correctAnswers: prev.correctAnswers + 1,
                isTimerRunning: false
            }));
        } else {
            setState(prev => ({
                ...prev,
                isTimerRunning: false
            }));
        }

        // Move to next question after a delay
        setTimeout(() => {
            const nextQuestion = state.currentQuestion + 1;

            if (nextQuestion < state.totalQuestions) {
                setState(prev => ({
                    ...prev,
                    currentQuestion: nextQuestion,
                    timeRemaining: 10,
                    isTimerRunning: true
                }));
            } else {
                setState(prev => ({
                    ...prev,
                    screen: 'results'
                }));
            }
        }, 1000);

        return isCorrect;
    };

    // Claim coins
    const claimCoins = async () => {
        // try {
        const baseCoins = state.correctAnswers * 5;
        const bonusCoins = state.correctAnswers === state.totalQuestions ? 10 : 0;
        const totalCoins = baseCoins + bonusCoins;

        //   await apiRequest("POST", "/api/coins/add", {
        //     userId: "current-user", // In a real app, this would be the actual user ID
        //     coinsEarned: totalCoins,
        //   });

        setState((prev) => ({
            ...prev,
            coinsClaimed: true,
        }));

        //   toast({
        //     title: "Coins Claimed!",
        //     description: `${totalCoins} coins have been added to your account.`,
        //     variant: "default",
        //   });
        // } catch (error) {
        //   console.error("Failed to claim coins:", error);
        //   toast({
        //     title: "Failed to claim coins",
        //     description: "Please try again later.",
        //     variant: "destructive",
        //   });
        // }
    };

    // Reset the game
    const resetGame = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }

        if (state.category) {
            const questions = generateQuestions(state.category, state.totalQuestions);
            setState({
                ...state,
                questions,
                currentQuestion: 0,
                correctAnswers: 0,
                timeRemaining: 10,
                screen: "game",
                isTimerRunning: true,
                coinsClaimed: false,
            });
        }
    };

    // Go back to category selection
    const goToCategories = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }

        setState({
            ...state,
            screen: "category",
            currentQuestion: 0,
            correctAnswers: 0,
            timeRemaining: 10,
            isTimerRunning: false,
            coinsClaimed: false,
        });
    };

    // Timer effect
    useEffect(() => {
        if (state.isTimerRunning && state.screen === "game") {
            timerRef.current = setInterval(() => {
                setState((prev) => {
                    if (prev.timeRemaining <= 1) {
                        // Time's up - move to next question
                        clearInterval(timerRef.current);

                        const nextQuestion = prev.currentQuestion + 1;
                        if (nextQuestion < prev.totalQuestions) {
                            return {
                                ...prev,
                                currentQuestion: nextQuestion,
                                timeRemaining: 10,
                                isTimerRunning: true,
                            };
                        } else {
                            return {
                                ...prev,
                                screen: "results",
                                isTimerRunning: false,
                            };
                        }
                    }

                    return {
                        ...prev,
                        timeRemaining: prev.timeRemaining - 1,
                    };
                });
            }, 1000);
        }

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [state.isTimerRunning, state.screen, state.currentQuestion]);

    // Calculate coins
    const calculateCoins = () => {
        const baseCoins = state.correctAnswers * 5;
        const bonusCoins = state.correctAnswers === state.totalQuestions ? 10 : 0;
        return baseCoins + bonusCoins;
    };

    return {
        state,
        setState,
        selectCategory,
        selectAnswer,
        claimCoins,
        resetGame,
        goToCategories,
        calculateCoins,
    };
}

export default useGameState
