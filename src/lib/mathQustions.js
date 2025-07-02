
export const CATEGORIES = [
  { id: 'addition', name: 'Addition', symbol: '+', bgColor: 'bg-indigo-50 dark:bg-indigo-950', borderColor: 'border-indigo-200 dark:border-indigo-700', textColor: 'text-indigo-600 dark:text-indigo-400' },
  { id: 'subtraction', name: 'Subtraction', symbol: '−', bgColor: 'bg-pink-50 dark:bg-pink-950', borderColor: 'border-pink-200 dark:border-pink-700', textColor: 'text-pink-600 dark:text-pink-400' },
  { id: 'multiplication', name: 'Multiplication', symbol: '×', bgColor: 'bg-purple-50 dark:bg-purple-950', borderColor: 'border-purple-200 dark:border-purple-700', textColor: 'text-purple-600 dark:text-purple-400' },
  { id: 'division', name: 'Division', symbol: '÷', bgColor: 'bg-blue-50 dark:bg-blue-950', borderColor: 'border-blue-200 dark:border-blue-700', textColor: 'text-blue-600 dark:text-blue-400' },
  { id: 'squares', name: 'Squares', symbol: 'x²', bgColor: 'bg-amber-50 dark:bg-amber-950', borderColor: 'border-amber-200 dark:border-amber-700', textColor: 'text-amber-600 dark:text-amber-400' },
  { id: 'squareRoots', name: 'Square Roots', symbol: '√x', bgColor: 'bg-red-50 dark:bg-red-950', borderColor: 'border-red-200 dark:border-red-700', textColor: 'text-red-600 dark:text-red-400' },
  { id: 'halves', name: 'Halves', symbol: '½', bgColor: 'bg-teal-50 dark:bg-teal-950', borderColor: 'border-teal-200 dark:border-teal-700', textColor: 'text-teal-600 dark:text-teal-400' },
  { id: 'doubles', name: 'Doubles', symbol: '2x', bgColor: 'bg-lime-50 dark:bg-lime-950', borderColor: 'border-lime-200 dark:border-lime-700', textColor: 'text-lime-600 dark:text-lime-400' },
  { id: 'mixed', name: 'Mixed', symbol: '?', bgColor: 'bg-emerald-50 dark:bg-emerald-950', borderColor: 'border-emerald-200 dark:border-emerald-700', textColor: 'text-emerald-600 dark:text-emerald-400' }
];

function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Generate a random number within a range
function getRandomNumber(min, max)  {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate answer options for a question
function generateOptions(answer, count, category) {
  const options = [answer];
  const minRange = category === 'multiplication' || category === 'squares' ? 0.7 : 0.9;
  const maxRange = category === 'multiplication' || category === 'squares' ? 1.3 : 1.1;
  
  while (options.length < count) {
    let option;
    
    // Generate plausible wrong answers
    if (answer < 20) {
      if (Math.random() > 0.5) {
        option = answer + getRandomNumber(1, 5);
      } else {
        option = Math.max(1, answer - getRandomNumber(1, 5));
      }
    } else {
      option = Math.floor(answer * (minRange + Math.random() * (maxRange - minRange)));
    }
    
    // Ensure the option is unique
    if (!options.includes(option) && option !== answer) {
      options.push(option);
    }
  }
  
  return shuffleArray(options);
}

// Generate a single question based on category
export function generateQuestion(category, { minRange, maxRange }) {
  let num1, num2, question, answer;
  
  switch(category) {
    case 'addition':
      num1 = getRandomNumber(minRange, maxRange);
      num2 = getRandomNumber(minRange, maxRange);
      question = `What is ${num1} + ${num2}?`;
      answer = num1 + num2;
      break;
      
    case 'subtraction':
      num1 = getRandomNumber(minRange, maxRange);
      num2 = getRandomNumber(minRange, maxRange);
      question = `What is ${num1} - ${num2}?`;
      answer = num1 - num2;
      break;
      
    case 'multiplication':
      num1 = getRandomNumber(minRange, maxRange);
      num2 = getRandomNumber(minRange, maxRange);
      question = `What is ${num1} × ${num2}?`;
      answer = num1 * num2;
      break;
      
    case 'division':
      num2 = getRandomNumber(minRange, maxRange);
      answer = getRandomNumber(minRange, maxRange);
      num1 = num2 * answer;
      question = `What is ${num1} ÷ ${num2}?`;
      break;
      
    case 'squares':
      num1 = getRandomNumber(minRange, maxRange);
      question = `What is ${num1}²?`;
      answer = num1 * num1;
      break;
      
    case 'squareRoots':
      answer = getRandomNumber(minRange, maxRange);
      num1 = answer * answer;
      question = `What is √${num1}?`;
      break;
      
    case 'halves':
      num1 = getRandomNumber(minRange, maxRange) * 2;
      question = `What is half of ${num1}?`;
      answer = num1 / 2;
      break;
      
    case 'doubles':
      num1 = getRandomNumber(minRange, maxRange);
      question = `What is double ${num1}?`;
      answer = num1 * 2;
      break;
      
    case 'mixed':
      // Pick a random category other than mixed
      const categories = ['addition', 'subtraction', 'multiplication', 'division', 'squares', 'squareRoots', 'halves', 'doubles'];
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      return generateQuestion(randomCategory, { minRange, maxRange });
      
    default:
      num1 = getRandomNumber(minRange, maxRange);
      num2 = getRandomNumber(minRange, maxRange);
      question = `What is ${num1} + ${num2}?`;
      answer = num1 + num2;
  }
  
  // Generate answer options (2-5 options)
  const optionCount = getRandomNumber(2, 5);
  const options = generateOptions(answer, optionCount, category);
  
  return {
    question,
    answer,
    options
  };
}

// Generate a set of questions
export function generateQuestions(category, count, { minRange, maxRange }) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateQuestion(category, { minRange, maxRange }));
  }
  return questions;
}
