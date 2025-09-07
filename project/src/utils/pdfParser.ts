import { Question } from '../types';

// Mock PDF parsing function - in a real app, this would use a PDF parsing library
export const parsePDFQuestions = async (file: File): Promise<Question[]> => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Mock extracted questions - in reality, this would parse the PDF content
  const mockQuestions: Question[] = [
    {
      id: '1',
      type: 'mcq',
      question: 'What is the capital of France?',
      options: ['London', 'Berlin', 'Paris', 'Madrid'],
      correctAnswer: 2,
      points: 1,
      explanation: 'Paris is the capital and largest city of France.'
    },
    {
      id: '2',
      type: 'true-false',
      question: 'The Earth is flat.',
      options: ['True', 'False'],
      correctAnswer: 1,
      points: 1,
      explanation: 'The Earth is approximately spherical in shape.'
    },
    {
      id: '3',
      type: 'mcq',
      question: 'Which programming language is known for its use in web development?',
      options: ['Python', 'JavaScript', 'C++', 'Java'],
      correctAnswer: 1,
      points: 2,
      explanation: 'JavaScript is primarily used for web development, both frontend and backend.'
    },
    {
      id: '4',
      type: 'short-answer',
      question: 'Explain the concept of photosynthesis in plants.',
      correctAnswer: 'Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce glucose and oxygen.',
      points: 3,
      explanation: 'This is a fundamental biological process that converts light energy into chemical energy.'
    },
    {
      id: '5',
      type: 'mcq',
      question: 'What is 2 + 2?',
      options: ['3', '4', '5', '6'],
      correctAnswer: 1,
      points: 1,
      explanation: 'Basic arithmetic: 2 + 2 = 4'
    }
  ];

  return mockQuestions;
};