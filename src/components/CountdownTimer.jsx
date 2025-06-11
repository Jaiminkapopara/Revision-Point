import React, { useState, useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

// Expose control methods with forwardRef
const CountdownTimer = forwardRef(({
    duration = 0,
    onStart = () => { },
    onComplete = () => { },
    autoStart = true,
    format = "hh:mm:ss",
    warningThreshold = 30
}, ref) => {

    const [timeLeft, setTimeLeft] = useState(duration);
    const [isRunning, setIsRunning] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [hasCompleted, setHasCompleted] = useState(false);
    const intervalRef = useRef(null);

    // Format time to hh:mm:ss
    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progressPercentage = ((duration - timeLeft) / duration) * 100;
    const isWarning = timeLeft <= warningThreshold && timeLeft > 0;

    const clear = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const startTimer = () => {
        if (!hasStarted) {
            onStart();
            setHasStarted(true);
        }
        setIsRunning(true);
    };

    const pauseTimer = () => {
        setIsRunning(false);
        clear();
    };

    const resetTimer = () => {
        pauseTimer();
        setTimeLeft(duration);
        setHasStarted(false);
        setHasCompleted(false);
    };

    // Timer logic
    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clear();
                        setIsRunning(false);
                        if (prev <= 1) {
                            clear();
                            setIsRunning(false);
                            if (!hasCompleted) {
                                // ✅ Defer the callback to next tick
                                setTimeout(() => {
                                    onComplete();
                                }, 0);
                                setHasCompleted(true);
                            }
                            return 0;
                        }
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return clear;
    }, [isRunning]);

    // Auto-start on mount
    useEffect(() => {
        if (autoStart) {
            startTimer();
        }
    }, []);

    // Ref methods exposed
    useImperativeHandle(ref, () => ({
        start: startTimer,
        pause: pauseTimer,
        reset: resetTimer,
        isRunning,
        timeLeft
    }));

    const timeString = formatTime(timeLeft);
    const [hours, minutes, seconds] = timeString.split(':');

    return (
        <div className="w-full max-w-md mx-auto p-4 relative overflow-hidden">

            <motion.div
                className="text-center"
                animate={isWarning ? {
                    scale: [1, 1.02, 1],
                } : {}}
                transition={{
                    duration: 1,
                    repeat: isWarning ? Infinity : 0,
                    ease: "easeInOut"
                }}
            >
                <div className="flex items-center justify-center gap-1 text-3xl font-mono font-bold">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={hours}
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className={isWarning ? 'text-destructive' : 'text-yellow-500'}
                        >
                            {hours}
                        </motion.span>
                    </AnimatePresence>
                    <span className={isWarning ? 'text-destructive' : 'text-yellow-500'}>:</span>
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={minutes}
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className={isWarning ? 'text-destructive' : 'text-yellow-500'}
                        >
                            {minutes}
                        </motion.span>
                    </AnimatePresence>
                    <span className={isWarning ? 'text-destructive' : 'text-yellow-500'}>:</span>
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={seconds}
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className={isWarning ? 'text-destructive' : 'text-yellow-500'}
                        >
                            {seconds}
                        </motion.span>
                    </AnimatePresence>
                </div>
            </motion.div>

            <Progress value={progressPercentage} className="h-2" indicatorClassName="bg-yellow-500"/>
        </div>
    );
});

export default CountdownTimer;
