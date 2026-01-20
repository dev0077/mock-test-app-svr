const { v4: uuidv4 } = require('uuid');

const exams = [];
const subjects = [];

// Sample subjects
const sampleSubjects = [
  { id: uuidv4(), name: 'Mathematics' },
  { id: uuidv4(), name: 'Physics' },
  { id: uuidv4(), name: 'Chemistry' },
  { id: uuidv4(), name: 'Biology' }
];

subjects.push(...sampleSubjects);

// Sample exam data
(async () => {
  const sampleQuestions = [
    {
      id: uuidv4(),
      question: 'What is the derivative of x²?',
      options: ['2x', 'x', '2', 'x²'],
      correctAnswer: 0,
      marks: 4
    },
    {
      id: uuidv4(),
      question: 'What is the speed of light?',
      options: ['3×10⁸ m/s', '3×10⁷ m/s', '3×10⁹ m/s', '3×10⁶ m/s'],
      correctAnswer: 0,
      marks: 4
    },
    {
      id: uuidv4(),
      question: 'What is the atomic number of carbon?',
      options: ['6', '12', '14', '8'],
      correctAnswer: 0,
      marks: 4
    }
  ];

  const sampleExam = {
    id: uuidv4(),
    title: 'JEE Main Mock Test 2024',
    description: 'Comprehensive mock test covering Physics, Chemistry and Mathematics',
    examType: 'MOCK_TEST',
    subjects: [
      {
        subject: sampleSubjects[0], // Mathematics
        questionCount: 10,
        marks: 40
      },
      {
        subject: sampleSubjects[1], // Physics
        questionCount: 10,
        marks: 40
      },
      {
        subject: sampleSubjects[2], // Chemistry
        questionCount: 10,
        marks: 40
      }
    ],
    examYear: 2024,
    examBoard: 'JEE',
    examSession: 'Main',
    price: 299.00,
    originalPrice: 499.00,
    discountPercentage: 40,
    isFree: false,
    duration: 180, // 3 hours
    totalQuestions: 30,
    totalMarks: 120,
    passingMarks: 72,
    negativeMarking: {
      enabled: true,
      ratio: 0.25
    },
    instructions: [
      'Read all instructions carefully before starting the exam',
      'Each question carries 4 marks',
      'There is negative marking of 1 mark for each wrong answer',
      'Use of calculator is not allowed',
      'Time duration is 3 hours'
    ],
    shuffleQuestions: true,
    shuffleOptions: true,
    showResults: {
      immediately: false,
      afterSubmission: true,
      showCorrectAnswers: true
    },
    allowReview: true,
    maxAttempts: 2,
    startDate: new Date('2024-01-01').toISOString(),
    endDate: new Date('2024-12-31').toISOString(),
    questions: sampleQuestions,
    tags: ['JEE', 'Engineering', 'Entrance', 'Mock Test'],
    difficulty: 'MEDIUM',
    language: 'English',
    stats: {
      totalAttempts: 1250,
      averageScore: 78.5,
      highestScore: 118,
      totalPurchases: 890
    },
    status: 'PUBLISHED',
    featured: true,
    createdBy: null,
    updatedBy: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // Free exam sample
  const freeExam = {
    id: uuidv4(),
    title: 'Free Practice Test - Basic Mathematics',
    description: 'Free practice test for basic mathematical concepts',
    examType: 'PRACTICE_SET',
    subjects: [
      {
        subject: sampleSubjects[0], // Mathematics
        questionCount: 5,
        marks: 20
      }
    ],
    examYear: null,
    examBoard: null,
    examSession: null,
    price: 0,
    originalPrice: null,
    discountPercentage: 0,
    isFree: true,
    duration: 30,
    totalQuestions: 5,
    totalMarks: 20,
    passingMarks: 10,
    negativeMarking: {
      enabled: false,
      ratio: 0
    },
    instructions: [
      'This is a free practice test',
      'Each question carries 4 marks',
      'No negative marking'
    ],
    shuffleQuestions: false,
    shuffleOptions: false,
    showResults: {
      immediately: true,
      afterSubmission: true,
      showCorrectAnswers: true
    },
    allowReview: true,
    maxAttempts: 5,
    startDate: null,
    endDate: null,
    questions: [sampleQuestions[0]],
    tags: ['Free', 'Practice', 'Mathematics'],
    difficulty: 'EASY',
    language: 'English',
    stats: {
      totalAttempts: 5432,
      averageScore: 16.2,
      highestScore: 20,
      totalPurchases: 0
    },
    status: 'PUBLISHED',
    featured: false,
    createdBy: null,
    updatedBy: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  exams.push(sampleExam, freeExam);
})();

module.exports = { exams, subjects };