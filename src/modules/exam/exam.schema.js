const { gql } = require('apollo-server-express');

module.exports = gql`
  enum ExamType {
    MOCK_TEST
    PREVIOUS_YEAR
    PRACTICE_SET
    CHAPTER_WISE
    FULL_LENGTH
  }

  enum ExamStatus {
    DRAFT
    PUBLISHED
    ARCHIVED
    SCHEDULED
  }

  enum DifficultyLevel {
    EASY
    MEDIUM
    HARD
    MIXED
  }

  type Subject {
    id: ID!
    name: String!
  }

  type ExamSubject {
    subject: Subject!
    questionCount: Int!
    marks: Int!
  }

  type NegativeMarking {
    enabled: Boolean!
    ratio: Float!
  }

  type ShowResults {
    immediately: Boolean!
    afterSubmission: Boolean!
    showCorrectAnswers: Boolean!
  }

  type ExamStats {
    totalAttempts: Int!
    averageScore: Float!
    highestScore: Int!
    totalPurchases: Int!
  }

  type Question {
    id: ID!
    question: String!
    options: [String!]!
    correctAnswer: Int
    marks: Int!
  }

  type QuestionResult {
    questionId: ID!
    question: String!
    userAnswer: Int
    correctAnswer: Int!
    isCorrect: Boolean!
    marks: Int!
    earnedMarks: Int!
  }

  type Exam {
    id: ID!
    title: String!
    description: String
    examType: ExamType!
    subjects: [ExamSubject!]!
    examYear: Int
    examBoard: String
    examSession: String
    price: Float!
    originalPrice: Float
    discountPercentage: Float!
    isFree: Boolean!
    duration: Int!
    totalQuestions: Int!
    totalMarks: Int!
    passingMarks: Int!
    negativeMarking: NegativeMarking!
    instructions: [String!]!
    shuffleQuestions: Boolean!
    shuffleOptions: Boolean!
    showResults: ShowResults!
    allowReview: Boolean!
    maxAttempts: Int!
    startDate: String
    endDate: String
    questions: [Question!]!
    tags: [String!]!
    difficulty: DifficultyLevel!
    language: String!
    stats: ExamStats!
    status: ExamStatus!
    featured: Boolean!
    createdBy: ID
    updatedBy: ID
    createdAt: String!
    updatedAt: String!
  }

  type ExamForTest {
    id: ID!
    title: String!
    description: String
    examType: ExamType!
    duration: Int!
    totalQuestions: Int!
    totalMarks: Int!
    passingMarks: Int!
    negativeMarking: NegativeMarking!
    instructions: [String!]!
    allowReview: Boolean!
    maxAttempts: Int!
    questions: [Question!]!
    language: String!
  }

  type ExamResult {
    examId: ID!
    userId: ID!
    score: Int!
    totalMarks: Int!
    percentage: Float!
    passed: Boolean!
    results: [QuestionResult!]!
    submittedAt: String!
  }

  input ExamSubjectInput {
    subject: ID!
    questionCount: Int!
    marks: Int!
  }

  input NegativeMarkingInput {
    enabled: Boolean!
    ratio: Float!
  }

  input ShowResultsInput {
    immediately: Boolean!
    afterSubmission: Boolean!
    showCorrectAnswers: Boolean!
  }

  input QuestionInput {
    question: String!
    options: [String!]!
    correctAnswer: Int!
    marks: Int!
  }

  input CreateExamInput {
    title: String!
    description: String
    examType: ExamType!
    subjects: [ExamSubjectInput!]!
    examYear: Int
    examBoard: String
    examSession: String
    price: Float!
    originalPrice: Float
    discountPercentage: Float
    duration: Int!
    passingMarks: Int
    negativeMarking: NegativeMarkingInput
    instructions: [String!]
    shuffleQuestions: Boolean
    shuffleOptions: Boolean
    showResults: ShowResultsInput
    allowReview: Boolean
    maxAttempts: Int
    startDate: String
    endDate: String
    questions: [QuestionInput!]
    tags: [String!]
    difficulty: DifficultyLevel
    language: String
    featured: Boolean
  }

  input UpdateExamInput {
    title: String
    description: String
    examType: ExamType
    subjects: [ExamSubjectInput!]
    examYear: Int
    examBoard: String
    examSession: String
    price: Float
    originalPrice: Float
    discountPercentage: Float
    duration: Int
    passingMarks: Int
    negativeMarking: NegativeMarkingInput
    instructions: [String!]
    shuffleQuestions: Boolean
    shuffleOptions: Boolean
    showResults: ShowResultsInput
    allowReview: Boolean
    maxAttempts: Int
    startDate: String
    endDate: String
    tags: [String!]
    difficulty: DifficultyLevel
    language: String
    status: ExamStatus
    featured: Boolean
  }

  input ExamFilterInput {
    examType: ExamType
    examBoard: String
    examYear: Int
    difficulty: DifficultyLevel
    isFree: Boolean
    featured: Boolean
    status: ExamStatus
    minPrice: Float
    maxPrice: Float
    tags: [String!]
    subjects: [ID!]
  }

  input AnswerInput {
    questionId: ID!
    selectedOption: Int!
  }

  extend type Query {
    exams(filter: ExamFilterInput, limit: Int, offset: Int): [Exam!]!
    exam(id: ID!): Exam
    examForTest(id: ID!): ExamForTest
    examsByType(examType: ExamType!): [Exam!]!
    featuredExams: [Exam!]!
    freeExams: [Exam!]!
    examsBySubject(subjectId: ID!): [Exam!]!
    examStats(id: ID!): ExamStats
  }

  extend type Mutation {
    createExam(input: CreateExamInput!): Exam!
    updateExam(id: ID!, input: UpdateExamInput!): Exam!
    deleteExam(id: ID!): Boolean!
    publishExam(id: ID!): Exam!
    archiveExam(id: ID!): Exam!
    submitExam(examId: ID!, answers: [AnswerInput!]!): ExamResult!
    purchaseExam(examId: ID!): Boolean!
  }
`;