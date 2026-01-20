const { v4: uuidv4 } = require('uuid');
const axios = require('axios');

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:4000/api';

// Helper function to make API calls
const apiCall = async (endpoint, method = 'GET', data = null, headers = {}) => {
  try {
    const config = {
      method,
      url: `${API_BASE_URL}${endpoint}`,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    if (data) {
      config.data = data;
    }

    console.log(`API Call: ${method} ${config.url}`);
    const response = await axios(config);
    
    console.log('API Response Status:', response.status);
    console.log('API Response Success:', response.data?.success);
    
    return response.data;
  } catch (error) {
    console.error(`API call failed: ${method} ${endpoint}`, {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data
    });
    throw new Error(error.response?.data?.error || error.message);
  }
};

const getAllExams = async (filter = {}, limit = 10, offset = 0) => {
  try {
    console.log('Service: getAllExams called with:', { filter, limit, offset });
    
    // Build query parameters
    const queryParams = new URLSearchParams();
    
    if (filter.examType) queryParams.append('examType', filter.examType);
    if (filter.examBoard) queryParams.append('examBoard', filter.examBoard);
    if (filter.examYear) queryParams.append('examYear', filter.examYear.toString());
    if (filter.difficulty) queryParams.append('difficulty', filter.difficulty);
    if (filter.isFree !== undefined) queryParams.append('isFree', filter.isFree.toString());
    if (filter.featured !== undefined) queryParams.append('featured', filter.featured.toString());
    if (filter.status) queryParams.append('status', filter.status);
    if (filter.minPrice !== undefined) queryParams.append('minPrice', filter.minPrice.toString());
    if (filter.maxPrice !== undefined) queryParams.append('maxPrice', filter.maxPrice.toString());
    if (filter.tags && filter.tags.length > 0) queryParams.append('tags', filter.tags.join(','));
    if (filter.subjects && filter.subjects.length > 0) queryParams.append('subjects', filter.subjects.join(','));
    
    queryParams.append('limit', limit.toString());
    queryParams.append('offset', offset.toString());

    const endpoint = `/exams?${queryParams.toString()}`;
    const response = await apiCall(endpoint);
    
    // Extract exams from the response: { success: true, data: { exams: [...] } }
    let exams = [];
    
    if (response && response.success && response.data && response.data.exams && Array.isArray(response.data.exams)) {
      exams = response.data.exams;
      console.log(`Service: Found ${exams.length} exams in response.data.exams`);
    } else {
      console.warn('Service: Unexpected response structure');
      console.log('Response structure:', {
        hasSuccess: !!response?.success,
        hasData: !!response?.data,
        hasExams: !!response?.data?.exams,
        isExamsArray: Array.isArray(response?.data?.exams)
      });
      return [];
    }
    
    // Transform MongoDB documents to match GraphQL schema
    const transformedExams = exams.map(exam => ({
      id: exam._id || exam.id,
      title: exam.title,
      description: exam.description,
      examType: exam.examType?.toUpperCase() || 'MOCK_TEST',
      subjects: exam.subjects?.map(subj => ({
        subject: {
          id: subj.subject._id,
          name: subj.subject.name,
          code: subj.subject.code
        },
        questionCount: subj.questionCount,
        marks: subj.marks
      })) || [],
      examYear: exam.examYear,
      examBoard: exam.examBoard,
      examSession: exam.examSession,
      price: parseFloat(exam.price) || 0,
      originalPrice: exam.originalPrice ? parseFloat(exam.originalPrice) : null,
      discountPercentage: parseFloat(exam.discountPercentage) || 0,
      isFree: exam.isFree || exam.price === 0,
      duration: exam.duration,
      totalQuestions: exam.totalQuestions,
      totalMarks: exam.totalMarks,
      passingMarks: exam.passingMarks,
      negativeMarking: {
        enabled: exam.negativeMarking?.enabled || false,
        ratio: exam.negativeMarking?.ratio || 0
      },
      instructions: exam.instructions || [],
      shuffleQuestions: exam.shuffleQuestions !== undefined ? exam.shuffleQuestions : true,
      shuffleOptions: exam.shuffleOptions !== undefined ? exam.shuffleOptions : true,
      showResults: {
        immediately: exam.showResults?.immediately || false,
        afterSubmission: exam.showResults?.afterSubmission !== undefined ? exam.showResults.afterSubmission : true,
        showCorrectAnswers: exam.showResults?.showCorrectAnswers || false
      },
      allowReview: exam.allowReview !== undefined ? exam.allowReview : true,
      maxAttempts: exam.maxAttempts || 1,
      startDate: exam.startDate,
      endDate: exam.endDate,
      questions: exam.questions || [],
      tags: exam.tags || [],
      difficulty: exam.difficulty?.toUpperCase() || 'MIXED',
      language: exam.language || 'english',
      stats: {
        totalAttempts: exam.stats?.totalAttempts || 0,
        averageScore: exam.stats?.averageScore || 0,
        highestScore: exam.stats?.highestScore || 0,
        totalPurchases: exam.stats?.totalPurchases || 0
      },
      status: exam.status?.toUpperCase() || 'DRAFT',
      featured: exam.featured || false,
      createdBy: exam.createdBy,
      updatedBy: exam.updatedBy,
      createdAt: exam.createdAt,
      updatedAt: exam.updatedAt
    }));
    
    console.log(`Service: Returning ${transformedExams.length} transformed exams`);
    return transformedExams;
    
  } catch (error) {
    console.error('Service: getAllExams error:', error.message);
    return [];
  }
};

const getExamById = async (id) => {
  try {
    const response = await apiCall(`/exams/${id}`);
    
    let exam = null;
    if (response && response.success && response.data) {
      // Might be { success: true, data: { exam: {...} } } or { success: true, data: {...} }
      exam = response.data.exam || response.data;
    } else if (response && response._id) {
      exam = response;
    }
    
    if (!exam || !exam._id) return null;
    
    // Transform the single exam
    return {
      id: exam._id || exam.id,
      title: exam.title,
      description: exam.description,
      examType: exam.examType?.toUpperCase() || 'MOCK_TEST',
      subjects: exam.subjects?.map(subj => ({
        subject: {
          id: subj.subject._id,
          name: subj.subject.name,
          code: subj.subject.code
        },
        questionCount: subj.questionCount,
        marks: subj.marks
      })) || [],
      examYear: exam.examYear,
      examBoard: exam.examBoard,
      examSession: exam.examSession,
      price: parseFloat(exam.price) || 0,
      originalPrice: exam.originalPrice ? parseFloat(exam.originalPrice) : null,
      discountPercentage: parseFloat(exam.discountPercentage) || 0,
      isFree: exam.isFree || exam.price === 0,
      duration: exam.duration,
      totalQuestions: exam.totalQuestions,
      totalMarks: exam.totalMarks,
      passingMarks: exam.passingMarks,
      negativeMarking: {
        enabled: exam.negativeMarking?.enabled || false,
        ratio: exam.negativeMarking?.ratio || 0
      },
      instructions: exam.instructions || [],
      shuffleQuestions: exam.shuffleQuestions !== undefined ? exam.shuffleQuestions : true,
      shuffleOptions: exam.shuffleOptions !== undefined ? exam.shuffleOptions : true,
      showResults: {
        immediately: exam.showResults?.immediately || false,
        afterSubmission: exam.showResults?.afterSubmission !== undefined ? exam.showResults.afterSubmission : true,
        showCorrectAnswers: exam.showResults?.showCorrectAnswers || false
      },
      allowReview: exam.allowReview !== undefined ? exam.allowReview : true,
      maxAttempts: exam.maxAttempts || 1,
      startDate: exam.startDate,
      endDate: exam.endDate,
      questions: exam.questions || [],
      tags: exam.tags || [],
      difficulty: exam.difficulty?.toUpperCase() || 'MIXED',
      language: exam.language || 'english',
      stats: {
        totalAttempts: exam.stats?.totalAttempts || 0,
        averageScore: exam.stats?.averageScore || 0,
        highestScore: exam.stats?.highestScore || 0,
        totalPurchases: exam.stats?.totalPurchases || 0
      },
      status: exam.status?.toUpperCase() || 'DRAFT',
      featured: exam.featured || false,
      createdBy: exam.createdBy,
      updatedBy: exam.updatedBy,
      createdAt: exam.createdAt,
      updatedAt: exam.updatedAt
    };
  } catch (error) {
    console.error(`Service: getExamById error for id ${id}:`, error.message);
    return null;
  }
};

const getExamForTest = async (id) => {
  try {
    const response = await apiCall(`/exams/${id}/test`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching exam for test ${id}:`, error.message);
    return null;
  }
};

const getExamsByType = async (examType) => {
  try {
    const response = await apiCall(`/exams/type/${examType}`);
    
    let exams = [];
    if (response && response.success && response.data && response.data.exams && Array.isArray(response.data.exams)) {
      exams = response.data.exams;
    } else if (response && response.data && Array.isArray(response.data)) {
      exams = response.data;
    } else if (Array.isArray(response)) {
      exams = response;
    }
    
    const transformedExams = exams.map(exam => ({
      id: exam._id || exam.id,
      title: exam.title,
      description: exam.description,
      examType: exam.examType?.toUpperCase() || 'MOCK_TEST',
      price: parseFloat(exam.price) || 0,
      isFree: exam.isFree || exam.price === 0,
      status: exam.status?.toUpperCase() || 'DRAFT',
      difficulty: exam.difficulty?.toUpperCase() || 'MIXED',
      featured: exam.featured || false,
      duration: exam.duration,
      totalQuestions: exam.totalQuestions,
      totalMarks: exam.totalMarks,
      tags: exam.tags || [],
      createdAt: exam.createdAt,
      updatedAt: exam.updatedAt
    }));
    
    return transformedExams;
  } catch (error) {
    console.error(`Service: getExamsByType error for type ${examType}:`, error.message);
    return [];
  }
};

const getFeaturedExams = async () => {
  try {
    const response = await apiCall('/exams/featured');
    
    let exams = [];
    if (response && response.success && response.data && response.data.exams && Array.isArray(response.data.exams)) {
      exams = response.data.exams;
    } else if (response && response.data && Array.isArray(response.data)) {
      exams = response.data;
    } else if (Array.isArray(response)) {
      exams = response;
    }
    
    // Apply the same transformation as getAllExams
    const transformedExams = exams.map(exam => ({
      id: exam._id || exam.id,
      title: exam.title,
      description: exam.description,
      examType: exam.examType?.toUpperCase() || 'MOCK_TEST',
      price: parseFloat(exam.price) || 0,
      originalPrice: exam.originalPrice ? parseFloat(exam.originalPrice) : null,
      discountPercentage: parseFloat(exam.discountPercentage) || 0,
      isFree: exam.isFree || exam.price === 0,
      featured: exam.featured || false,
      status: exam.status?.toUpperCase() || 'DRAFT',
      difficulty: exam.difficulty?.toUpperCase() || 'MIXED',
      stats: {
        totalAttempts: exam.stats?.totalAttempts || 0,
        averageScore: exam.stats?.averageScore || 0,
        highestScore: exam.stats?.highestScore || 0,
        totalPurchases: exam.stats?.totalPurchases || 0
      },
      duration: exam.duration,
      totalQuestions: exam.totalQuestions,
      totalMarks: exam.totalMarks,
      tags: exam.tags || [],
      createdAt: exam.createdAt,
      updatedAt: exam.updatedAt
    }));
    
    return transformedExams;
  } catch (error) {
    console.error('Service: getFeaturedExams error:', error.message);
    return [];
  }
};

const getFreeExams = async () => {
  try {
    const response = await apiCall('/exams/free');
    
    let exams = [];
    if (response && response.success && response.data && response.data.exams && Array.isArray(response.data.exams)) {
      exams = response.data.exams;
    } else if (response && response.data && Array.isArray(response.data)) {
      exams = response.data;
    } else if (Array.isArray(response)) {
      exams = response;
    }
    
    // Apply the same transformation
    const transformedExams = exams.map(exam => ({
      id: exam._id || exam.id,
      title: exam.title,
      description: exam.description,
      examType: exam.examType?.toUpperCase() || 'MOCK_TEST',
      price: parseFloat(exam.price) || 0,
      isFree: exam.isFree || exam.price === 0,
      status: exam.status?.toUpperCase() || 'DRAFT',
      difficulty: exam.difficulty?.toUpperCase() || 'MIXED',
      featured: exam.featured || false,
      duration: exam.duration,
      totalQuestions: exam.totalQuestions,
      totalMarks: exam.totalMarks,
      tags: exam.tags || [],
      createdAt: exam.createdAt,
      updatedAt: exam.updatedAt
    }));
    
    return transformedExams;
  } catch (error) {
    console.error('Service: getFreeExams error:', error.message);
    return [];
  }
};

const getExamsBySubject = async (subjectId) => {
  try {
    const response = await apiCall(`/exams/subject/${subjectId}`);
    
    let exams = [];
    if (response && response.success && response.data && response.data.exams && Array.isArray(response.data.exams)) {
      exams = response.data.exams;
    } else if (response && response.data && Array.isArray(response.data)) {
      exams = response.data;
    } else if (Array.isArray(response)) {
      exams = response;
    }
    
    const transformedExams = exams.map(exam => ({
      id: exam._id || exam.id,
      title: exam.title,
      description: exam.description,
      examType: exam.examType?.toUpperCase() || 'MOCK_TEST',
      price: parseFloat(exam.price) || 0,
      isFree: exam.isFree || exam.price === 0,
      status: exam.status?.toUpperCase() || 'DRAFT',
      difficulty: exam.difficulty?.toUpperCase() || 'MIXED',
      featured: exam.featured || false,
      duration: exam.duration,
      totalQuestions: exam.totalQuestions,
      totalMarks: exam.totalMarks,
      tags: exam.tags || [],
      createdAt: exam.createdAt,
      updatedAt: exam.updatedAt
    }));
    
    return transformedExams;
  } catch (error) {
    console.error(`Service: getExamsBySubject error for subject ${subjectId}:`, error.message);
    return [];
  }
};

const getExamStats = async (id) => {
  try {
    const response = await apiCall(`/exams/${id}/stats`);
    
    if (response && response.success && response.data) {
      return response.data;
    }
    return null;
  } catch (error) {
    console.error(`Service: getExamStats error for id ${id}:`, error.message);
    return null;
  }
};

module.exports = {
  getAllExams,
  getExamById,
  getFeaturedExams,
  getFreeExams,
  getExamsByType,
  getExamsBySubject,
  getExamStats
};