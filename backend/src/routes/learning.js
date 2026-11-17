
import express from 'express';
import auth from '../middleware/auth.js';

const router = express.Router();

const catalog = [
  {
    id: 'python-foundations',
    title: 'Python Foundations',
    category: 'Programming',
    level: 'Beginner',
    duration: '3 weeks',
    skills: ['Python basics', 'Functions', 'Problem solving'],
    description: 'Build confidence with Python fundamentals and coding exercises.'
  },
  {
    id: 'web-development',
    title: 'Modern Web Development',
    category: 'Web Development',
    level: 'Beginner',
    duration: '4 weeks',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    description: 'Create responsive websites and interactive user interfaces.'
  },
  {
    id: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    category: 'Artificial Intelligence',
    level: 'Intermediate',
    duration: '5 weeks',
    skills: ['AI concepts', 'Data', 'Model evaluation'],
    description: 'Understand machine learning concepts and practical AI use cases.'
  },
  {
    id: 'database-design',
    title: 'Database Essentials',
    category: 'Database',
    level: 'Beginner',
    duration: '2 weeks',
    skills: ['MongoDB', 'CRUD', 'Data modelling'],
    description: 'Learn how applications store, query and manage information.'
  }
];

// Get all available courses
router.get('/courses', auth, (req, res) => {
  res.json(catalog);
});

// Get personalized learning path
router.get('/path', auth, (req, res) => {
  const interests = (req.user.interests || [])
    .map(item => item.toLowerCase());

  const ordered = [...catalog].sort((a, b) => {
    const aMatch = interests.some(item =>
      (a.category + a.title).toLowerCase().includes(item)
    );

    const bMatch = interests.some(item =>
      (b.category + b.title).toLowerCase().includes(item)
    );

    return Number(bMatch) - Number(aMatch);
  });

  res.json({
    learnerLevel: req.user.skillLevel || 'Beginner',

    explanation: 'Your suggested learning path is ordered using your saved interests and skill level.',

    steps: ordered.map((course, index) => ({
      order: index + 1,
      ...course,
      status: index === 0 ? 'Start here' : 'Recommended next'
    }))
  });
});

export default router;
