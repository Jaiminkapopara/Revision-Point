import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import React, { useEffect, useRef, useState } from 'react'

const GameScreen = ({ 
    question, 
    questionNumber, 
    totalQuestions, 
    timeRemaining,
    onSelectAnswer
  }) => {
  
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    const [answerDisabled, setAnswerDisabled] = useState(false);
    const containerRef = useRef(null);
    
    // Reset state when question changes
    useEffect(() => {
      setSelectedAnswer(null);
      setIsCorrect(null);
      setAnswerDisabled(false);
    }, [question]);
    
    const handleAnswerClick = (answer) => {
      if (answerDisabled) return;
      
      setSelectedAnswer(answer);
      setAnswerDisabled(true);
      
      const correct = onSelectAnswer(answer);
      setIsCorrect(correct);
    };
    
    // Generate option positions based on number of options
    const getOptionPositions = () => {
      const optionCount = question.options.length;
      let positions = [];
      
      // Create a circular or pentagonal layout
      if (optionCount === 2) {
        positions = [
          { top: '15%', left: '25%', size: '80px', delay: '0s' },
          { top: '15%', left: '75%', size: '80px', delay: '0.1s' }
        ];
      } else if (optionCount === 3) {
        positions = [
          { top: '10%', left: '50%', size: '80px', delay: '0s' },
          { top: '70%', left: '25%', size: '80px', delay: '0.1s' },
          { top: '70%', left: '75%', size: '80px', delay: '0.2s' }
        ];
      } else if (optionCount === 4) {
        positions = [
          { top: '10%', left: '30%', size: '75px', delay: '0s' },
          { top: '10%', left: '70%', size: '75px', delay: '0.1s' },
          { top: '70%', left: '30%', size: '75px', delay: '0.2s' },
          { top: '70%', left: '70%', size: '75px', delay: '0.3s' }
        ];
      } else {
        // For 5 or more options, create a pentagonal layout
        const radius = 40; // % from center
        const centerX = 50;
        const centerY = 40;
        
        for (let i = 0; i < optionCount; i++) {
          // Calculate position on a circle/pentagon
          const angle = (i * (2 * Math.PI / optionCount)) - (Math.PI / 2); // Start from top
          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);
          
          positions.push({
            top: `${y}%`,
            left: `${x}%`,
            size: '70px',
            delay: `${i * 0.1}s`
          });
        }
      }
      
      return positions;
    };
    
    // Generate SVG connections between options
    const renderConnections = () => {
      const optionCount = question.options.length;
      const positions = getOptionPositions();
      const lines = [];
      
      // Function to calculate center coordinates
      const getCenter = (pos) => {
        const size = parseInt(pos.size);
        return {
          x: parseFloat(pos.left) / 100,
          y: parseFloat(pos.top) / 100,
          radius: size / 2
        };
      };
      
      // Connect in a circle
      for (let i = 0; i < optionCount; i++) {
        const startPos = getCenter(positions[i]);
        const endPos = getCenter(positions[(i + 1) % optionCount]);
        
        const startX = startPos.x * 100;
        const startY = startPos.y * 100;
        const endX = endPos.x * 100;
        const endY = endPos.y * 100;
        
        // Determine different colors for connections
        const colorIndex = i % 5;
        let strokeColor;
        
        switch (colorIndex) {
          case 0: strokeColor = "#7c3aed"; break; // Purple
          case 1: strokeColor = "#ec4899"; break; // Pink
          case 2: strokeColor = "#06b6d4"; break; // Cyan
          case 3: strokeColor = "#f59e0b"; break; // Amber
          case 4: strokeColor = "#10b981"; break; // Emerald
          default: strokeColor = "#7c3aed";
        }
        
        lines.push(
          <line 
            key={`line-${i}`} 
            x1={`${startX}%`} 
            y1={`${startY}%`} 
            x2={`${endX}%`} 
            y2={`${endY}%`} 
            stroke={strokeColor}
            strokeWidth="2"
            strokeOpacity="0.6"
            className="connection-line"
          />
        );
      }
      
      return (
        <svg className="connection-lines">
          {lines}
        </svg>
      );
    };
    
    const positions = getOptionPositions();
    
    return (
      <Card className="arcade-shadow backdrop-blur-sm rounded-xl p-6 md:p-8 w-full">
        <CardContent className="p-0">
          <div className="text-center">
            {/* Timer */}
            <div className="mb-2 relative">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-muted-foreground">Time Remaining</span>
                <span 
                  className={`font-bold text-lg py-1 px-3 rounded-full ${
                    timeRemaining <= 3 
                      ? 'bg-red-100 text-red-600 dark:bg-red-600/20 dark:text-red-500' 
                      : 'bg-purple-100 text-purple-700 dark:bg-purple-600/20 dark:text-purple-500'
                  }`}
                >
                  {timeRemaining}s
                </span>
              </div>
              
              {/* Linear Progress Bar */}
              <Progress
                value={(timeRemaining / 10) * 100} 
                className="h-4 bg-gray-200"
                indicatorClassName={`${
                  timeRemaining <= 3 
                    ? 'bg-red-500 dark:bg-red-600' 
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 dark:bg-gradient-to-r dark:from-purple-800 dark:to-indigo-900'
                } transition-all`}
              />
              
              {/* Question Counter */}
              <div className="mt-2 flex justify-between items-center">
                <span className="text-sm font-medium">Question {questionNumber} of {totalQuestions}</span>
                <span className="text-sm font-medium text-purple-600">
                  {Math.floor((questionNumber / totalQuestions) * 100)}% Complete
                </span>
              </div>
            </div>
            
            {/* Question Display */}
            <div className="mb-4">
              <div className="py-4 px-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:bg-gradient-to-r dark:from-indigo-900/50 dark:to-purple-900/50 border border-indigo-200 dark:border-indigo-800 rounded-xl inline-block shadow-sm">
                <h2 className="text-xl md:text-2xl font-bold ">{question.question}</h2>
              </div>
            </div>
            
            {/* Game Options Container */}
            <div 
              ref={containerRef}
              className="game-options-container flex justify-center items-center mt-8"
              style={{ height: positions.length <= 3 ? '280px' : '320px' }}
            >
              {/* Connection lines */}
              {renderConnections()}
              
              {/* Option nodes */}
              {question.options.map((option, index) => {
                const position = positions[index];
                const size = position.size;
                
                let nodeClasses = "option-node float-animation";
                if (selectedAnswer !== null) {
                  if (option === question.answer) {
                    nodeClasses += " correct";
                  } else if (option === selectedAnswer && !isCorrect) {
                    nodeClasses += " wrong";
                  }
                }
                
                // Different animation delays for floating effect
                const floatDelay = `${(index % 3) * 0.5}s`;
                
                return (
                  <div
                    key={index}
                    className={nodeClasses}
                    style={{
                      top: position.top,
                      left: position.left,
                      width: size,
                      height: size,
                      animationDelay: floatDelay,
                      transform: 'translate(-50%, -50%)',
                      opacity: 0,
                      animation: `float 3s ease-in-out infinite ${floatDelay}, fadeIn 0.5s forwards ${position.delay}`
                    }}
                    onClick={() => handleAnswerClick(option)}
                  >
                    <div className="option-node-content">
                      {option}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
        
        {/* Additional styles */}
        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          }
        `}</style>
      </Card>
    );  
}

export default GameScreen
