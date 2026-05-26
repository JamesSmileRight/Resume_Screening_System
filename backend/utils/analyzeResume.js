// utils/analyzeResume.js - Resume Analysis Utilities
const SKILL_DATABASE = [
  'React', 'Node.js', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#',
  'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Express', 'Django', 'Flask', 'AWS',
  'Docker', 'Kubernetes', 'Git', 'HTML', 'CSS', 'Vue.js', 'Angular', 'Next.js',
  'REST API', 'GraphQL', 'Microservices', 'Agile', 'SCRUM', 'Linux', 'Windows',
  'Machine Learning', 'AI', 'Data Science', 'TensorFlow', 'Pandas', 'Scikit-learn',
  'Figma', 'UI/UX', 'Product Management', 'Business Analysis', 'Leadership',
  'Communication', 'Problem Solving', 'Analytical', 'Teamwork', 'Project Management',
  'Firebase', 'Redis', 'Elasticsearch', 'Apache Kafka', 'Jenkins', 'CI/CD',
  'DevOps', 'Cloud Computing', 'Azure', 'GCP', 'Terraform', 'Ansible'
];

/**
 * Extract skills from resume text using keyword matching
 * @param {String} text - Resume text
 * @returns {Array} - Found skills
 */
export const extractSkills = (text) => {
  if (!text) return [];

  const textLower = text.toLowerCase();
  const foundSkills = [];
  const uniqueSkills = new Set();

  // Match skills from database
  SKILL_DATABASE.forEach((skill) => {
    if (textLower.includes(skill.toLowerCase())) {
      if (!uniqueSkills.has(skill)) {
        uniqueSkills.add(skill);
        foundSkills.push(skill);
      }
    }
  });

  return foundSkills;
};

/**
 * Calculate candidate score based on matched skills
 * @param {Array} matchedSkills - Skills found in resume
 * @param {Array} requiredSkills - Skills required by job
 * @returns {Number} - Score (0-100)
 */
export const calculateScore = (matchedSkills, requiredSkills) => {
  if (!requiredSkills || requiredSkills.length === 0) {
    return 0;
  }

  // Simple scoring: count matched required skills
  const matchedRequired = matchedSkills.filter((skill) =>
    requiredSkills.some((req) => req.toLowerCase() === skill.toLowerCase())
  );

  // Calculate percentage of required skills matched
  let score = (matchedRequired.length / requiredSkills.length) * 100;

  // Bonus for extra skills (max 20 bonus points)
  const extraSkills = matchedSkills.length - matchedRequired.length;
  const bonusPoints = Math.min(extraSkills * 2, 20);
  score = Math.min(score + bonusPoints, 100);

  return Math.round(score);
};

/**
 * Determine candidate status based on score
 * @param {Number} score - Candidate score
 * @returns {String} - Status: 'Selected' or 'Rejected'
 */
export const determineStatus = (score) => {
  return score >= 70 ? 'Selected' : 'Rejected';
};

/**
 * Complete resume analysis workflow
 * @param {String} resumeText - Full resume text
 * @param {Array} requiredSkills - Required skills from job
 * @returns {Object} - Analysis result
 */
export const analyzeResume = (resumeText, requiredSkills = []) => {
  // Extract all skills from resume
  const allSkills = extractSkills(resumeText);

  // Find matched and missing skills
  const matchedSkills = allSkills.filter((skill) =>
    requiredSkills.some((req) => req.toLowerCase() === skill.toLowerCase())
  );

  const missingSkills = requiredSkills.filter(
    (required) =>
      !allSkills.some((skill) => skill.toLowerCase() === required.toLowerCase())
  );

  // Calculate score
  const score = calculateScore(allSkills, requiredSkills);

  // Determine status
  const status = determineStatus(score);

  return {
    matchedSkills,
    missingSkills,
    score,
    status,
    allSkills,
  };
};

/**
 * Extract candidate name from resume text (simple heuristic)
 * Looks for common name patterns at the beginning
 * @param {String} text - Resume text
 * @returns {String} - Extracted candidate name
 */
export const extractCandidateName = (text) => {
  if (!text) return 'Unknown Candidate';

  const lines = text.split('\n').filter((line) => line.trim().length > 0);

  // First non-empty line is usually the name
  const firstLine = lines[0];

  // Remove common prefixes
  let name = firstLine
    .replace(/^(resume|cv|curriculum vitae|name:)/i, '')
    .trim();

  // If too long, take first 2 words
  if (name.length > 50) {
    name = name.split(' ').slice(0, 2).join(' ');
  }

  return name || 'Unknown Candidate';
};

/**
 * Extract email from resume text
 * @param {String} text - Resume text
 * @returns {String} - Email or empty string
 */
export const extractEmail = (text) => {
  if (!text) return '';

  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const match = text.match(emailRegex);

  return match ? match[0] : '';
};

/**
 * Extract phone number from resume text
 * @param {String} text - Resume text
 * @returns {String} - Phone or empty string
 */
export const extractPhone = (text) => {
  if (!text) return '';

  // Matches various phone formats: +1 (555) 555-5555, 555-555-5555, +1555555555
  const phoneRegex = /(\+\d{1,2}\s?)?(\d{3}[-.\s]?)?\d{3}[-.\s]?\d{4}/;
  const match = text.match(phoneRegex);

  return match ? match[0] : '';
};
