const ExamService = require('./exam.service');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

const getUserFromToken = (token) => {
  if (!token) return null;
  try {
    return jwt.verify(token.replace('Bearer ', '').trim(), JWT_SECRET);
  } catch (e) {
    return null;
  }
};

const requireAuth = (token) => {
  const user = getUserFromToken(token);
  if (!user) throw new Error('Authentication required');
  return user;
};

module.exports = {
  Query: {
    exams: async (_, { filter, limit = 10, offset = 0 }) => {
      try {
        console.log('Resolver: exams called with:', { filter, limit, offset });
        const result = await ExamService.getAllExams(filter, limit, offset);
        
        // Ensure we always return an array
        if (!result || !Array.isArray(result)) {
            console.warn('Resolver: exams service returned non-array:', result);
          return [];
        }
        
        console.log('Resolver: exams result:', result);
        return result;
      } catch (error) {
        console.error('Resolver: exams error:', error);
        return []; // Return empty array on error
      }
    },
    
    exam: async (_, { id }) => {
      try {
        const result = await ExamService.getExamById(id);
        return result;
      } catch (error) {
        console.error('Resolver: exam error:', error);
        return null;
      }
    },
    
    examForTest: async (_, { id }, { token }) => {
      // Optional authentication for premium exams
      const exam = await ExamService.getExamById(id);
      if (exam && !exam.isFree) {
        requireAuth(token); // Require auth for paid exams
      }
      return await ExamService.getExamForTest(id);
    },
    
    examsByType: async (_, { examType }) => {
      try {
        const result = await ExamService.getExamsByType(examType);
        return Array.isArray(result) ? result : [];
      } catch (error) {
        console.error('Resolver: examsByType error:', error);
        return [];
      }
    },
    
    featuredExams: async () => {
      try {
        const result = await ExamService.getFeaturedExams();
        return Array.isArray(result) ? result : [];
      } catch (error) {
        console.error('Resolver: featuredExams error:', error);
        return [];
      }
    },
    
    freeExams: async () => {
      try {
        const result = await ExamService.getFreeExams();
        return Array.isArray(result) ? result : [];
      } catch (error) {
        console.error('Resolver: freeExams error:', error);
        return [];
      }
    },
    
    examsBySubject: async (_, { subjectId }) => {
      try {
        const result = await ExamService.getExamsBySubject(subjectId);
        return Array.isArray(result) ? result : [];
      } catch (error) {
        console.error('Resolver: examsBySubject error:', error);
        return [];
      }
    },
    
    examStats: async (_, { id }) => {
      try {
        const result = await ExamService.getExamStats(id);
        return result;
      } catch (error) {
        console.error('Resolver: examStats error:', error);
        return null;
      }
    }
  },
  
  Mutation: {
    createExam: async (_, { input }, { token }) => {
      try {
        const user = requireAuth(token);
        const authToken = token.replace('Bearer ', '').trim();
        return await ExamService.createExam(input, user.id, authToken);
      } catch (error) {
        console.error('Resolver: createExam error:', error);
        throw error;
      }
    },
    
    updateExam: async (_, { id, input }, { token }) => {
      try {
        const user = requireAuth(token);
        const authToken = token.replace('Bearer ', '').trim();
        return await ExamService.updateExam(id, input, user.id, authToken);
      } catch (error) {
        console.error('Resolver: updateExam error:', error);
        throw error;
      }
    },
    
    deleteExam: async (_, { id }, { token }) => {
      try {
        requireAuth(token);
        const authToken = token.replace('Bearer ', '').trim();
        return await ExamService.deleteExam(id, authToken);
      } catch (error) {
        console.error('Resolver: deleteExam error:', error);
        throw error;
      }
    },
    
    publishExam: async (_, { id }, { token }) => {
      try {
        requireAuth(token);
        const authToken = token.replace('Bearer ', '').trim();
        return await ExamService.publishExam(id, authToken);
      } catch (error) {
        console.error('Resolver: publishExam error:', error);
        throw error;
      }
    },
    
    archiveExam: async (_, { id }, { token }) => {
      try {
        requireAuth(token);
        const authToken = token.replace('Bearer ', '').trim();
        return await ExamService.archiveExam(id, authToken);
      } catch (error) {
        console.error('Resolver: archiveExam error:', error);
        throw error;
      }
    },
    
    submitExam: async (_, { examId, answers }, { token }) => {
      try {
        const user = requireAuth(token);
        const authToken = token.replace('Bearer ', '').trim();
        return await ExamService.submitExam(examId, answers, user.id, authToken);
      } catch (error) {
        console.error('Resolver: submitExam error:', error);
        throw error;
      }
    },
    
    purchaseExam: async (_, { examId }, { token }) => {
      try {
        const user = requireAuth(token);
        const authToken = token.replace('Bearer ', '').trim();
        return await ExamService.purchaseExam(examId, user.id, authToken);
      } catch (error) {
        console.error('Resolver: purchaseExam error:', error);
        throw error;
      }
    }
  }
};