import { UserAnswer, ReadingQuestion, ListeningQuestion } from './types';

export function calculateReadingScore(
  questions: ReadingQuestion[],
  answers: UserAnswer[]
): number {
  let correctAnswers = 0;
  const totalQuestions = questions.length;

  questions.forEach((question) => {
    const userAnswer = answers.find((a) => a.questionId === question.id);
    if (!userAnswer) return;

    if (Array.isArray(question.correctAnswer)) {
      // For multiple answer questions
      const userAnswerArray = Array.isArray(userAnswer.answer)
        ? userAnswer.answer
        : [userAnswer.answer];
      const isCorrect =
        userAnswerArray.length === question.correctAnswer.length &&
        userAnswerArray.every((ans) => question.correctAnswer.includes(ans));
      if (isCorrect) correctAnswers += question.points;
    } else {
      // For single answer questions
      if (userAnswer.answer === question.correctAnswer) {
        correctAnswers += question.points;
      }
    }
  });

  // Convert to 0-30 scale
  const maxPoints = questions.reduce((sum, q) => sum + q.points, 0);
  return Math.round((correctAnswers / maxPoints) * 30);
}

export function calculateListeningScore(
  questions: ListeningQuestion[],
  answers: UserAnswer[]
): number {
  let correctAnswers = 0;
  const totalQuestions = questions.length;

  questions.forEach((question) => {
    const userAnswer = answers.find((a) => a.questionId === question.id);
    if (!userAnswer) return;

    if (Array.isArray(question.correctAnswer)) {
      const userAnswerArray = Array.isArray(userAnswer.answer)
        ? userAnswer.answer
        : [userAnswer.answer];
      const isCorrect =
        userAnswerArray.length === question.correctAnswer.length &&
        userAnswerArray.every((ans) => question.correctAnswer.includes(ans));
      if (isCorrect) correctAnswers += question.points;
    } else {
      if (userAnswer.answer === question.correctAnswer) {
        correctAnswers += question.points;
      }
    }
  });

  const maxPoints = questions.reduce((sum, q) => sum + q.points, 0);
  return Math.round((correctAnswers / maxPoints) * 30);
}

export function calculateSpeakingScore(
  responseLength: number,
  responseTime: number
): number {
  // Simplified scoring rubric
  // In real TOEFL, this would involve AI analysis of fluency, pronunciation, etc.
  let score = 0;

  // Length check (should be substantial)
  if (responseLength > 100) score += 10;
  else if (responseLength > 50) score += 5;

  // Time utilization (used most of the time)
  if (responseTime > 30) score += 10;
  else if (responseTime > 15) score += 5;

  // Base score for attempting
  score += 10;

  return Math.min(score, 30);
}

export function calculateWritingScore(
  wordCount: number,
  minWords: number,
  taskType: 'integrated' | 'independent'
): number {
  // Simplified scoring rubric
  let score = 0;

  if (taskType === 'integrated') {
    // Integrated task: 150-225 words recommended
    if (wordCount >= 150 && wordCount <= 300) score += 15;
    else if (wordCount >= 100) score += 10;
    else if (wordCount >= 50) score += 5;
  } else {
    // Independent task: 300+ words recommended
    if (wordCount >= 300) score += 15;
    else if (wordCount >= 200) score += 10;
    else if (wordCount >= 100) score += 5;
  }

  // Additional points for meeting minimum
  if (wordCount >= minWords) score += 15;

  return Math.min(score, 30);
}

export function calculateTotalScore(
  reading: number,
  listening: number,
  speaking: number,
  writing: number
): number {
  return reading + listening + speaking + writing;
}
