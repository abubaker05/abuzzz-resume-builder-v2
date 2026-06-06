/**
 * defaultResumeData.js
 * ────────────────────
 * Generic sample data used to pre-populate the resume editor.
 * All personal details are fictional / placeholder.
 */

export const defaultResumeData = {
  personal: {
    name:      'John Doe',
    phone:     '+1 (555) 000-1234',
    email:     'john.doe@example.com',
    github:    'https://github.com/johndoe',
    linkedin:  'https://linkedin.com/in/johndoe',
    portfolio: 'https://johndoe.dev',
    address:   '',
  },

  education: [
    {
      id:     'edu-1',
      inst:   'Example University',
      degree: 'Bachelor of Technology (B.Tech)',
      spec:   'Computer Science & Engineering',
      score:  '8.7 CGPA',
      board:  'Example State Technical University',
      start:  'Aug 2021',
      end:    'May 2025',
    },
    {
      id:     'edu-2',
      inst:   'City Junior College',
      degree: 'Intermediate (MPC)',
      spec:   '',
      score:  '92%',
      board:  'State Board of Intermediate Education',
      start:  'Jun 2019',
      end:    'May 2021',
    },
    {
      id:     'edu-3',
      inst:   'Greenwood High School',
      degree: '10th (SSC)',
      spec:   '',
      score:  '9.8 GPA',
      board:  'State Board of Secondary Education',
      start:  'Apr 2018',
      end:    'Mar 2019',
    },
  ],

  skills: [
    {
      id:    'skill-1',
      cat:   'Languages',
      items: ['JavaScript', 'Python', 'Java', 'C'],
    },
    {
      id:    'skill-2',
      cat:   'Frontend',
      items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Angular'],
    },
    {
      id:    'skill-3',
      cat:   'Backend & Tools',
      items: ['Node.js', 'Express.js', 'Git', 'REST APIs'],
    },
    {
      id:    'skill-4',
      cat:   'Cloud & Database',
      items: ['MySQL', 'MongoDB', 'AWS', 'Firebase'],
    },
    {
      id:    'skill-5',
      cat:   'Core Concepts',
      items: ['Data Structures', 'Operating Systems', 'Computer Networks', 'OOP'],
    },
  ],

  projects: [
    {
      id:    'proj-1',
      title: 'DevConnect — Developer Social Platform',
      desc:  'Built a full-stack social platform for developers to share projects, follow peers, and collaborate in real-time.',
      tech:  'React, Node.js, Express, MongoDB, Socket.io',
      link:  'https://github.com/johndoe/devconnect',
      date:  'Jan 2025',
    },
    {
      id:    'proj-2',
      title: 'SmartBudget — Personal Finance Tracker',
      desc:  'Developed a responsive web app to track income, expenses, and savings goals with visual analytics.',
      tech:  'React, Chart.js, Firebase, Tailwind CSS',
      link:  'https://github.com/johndoe/smartbudget',
      date:  'Oct 2024',
    },
    {
      id:    'proj-3',
      title: 'AutoML Dashboard',
      desc:  'Created a no-code ML pipeline dashboard where users can upload datasets and train classification models.',
      tech:  'Python, Streamlit, Scikit-learn, Pandas',
      link:  'https://github.com/johndoe/automl-dashboard',
      date:  'Jul 2024',
    },
  ],

  internship: [
    {
      id:      'intern-1',
      role:    'Frontend Developer Intern',
      company: 'TechStart Solutions',
      desc:    'Built and maintained responsive UI components using React and Tailwind CSS. Improved page load time by 35% through code splitting and lazy loading.',
      link:    '',
      start:   'Jun 2024',
      end:     'Nov 2024',
    },
    {
      id:      'intern-2',
      role:    'Full Stack Intern',
      company: 'CloudBase Inc.',
      desc:    'Developed RESTful APIs using Node.js and Express. Integrated third-party payment gateway and deployed services on AWS EC2.',
      link:    '',
      start:   'Dec 2024',
      end:     'Mar 2025',
    },
  ],

  certifications: [
    {
      id:     'cert-1',
      name:   'The Web Developer Bootcamp — Udemy',
      issuer: 'Udemy',
      link:   '',
      start:  'Mar 2023',
      end:    'Apr 2023',
    },
    {
      id:     'cert-2',
      name:   'Cloud Computing Fundamentals — NPTEL',
      issuer: 'NPTEL',
      link:   '',
      start:  'Jan 2024',
      end:    'Apr 2024',
    },
    {
      id:     'cert-3',
      name:   'Machine Learning A–Z — Coursera',
      issuer: 'Coursera',
      link:   '',
      start:  'Aug 2024',
      end:    'Sep 2024',
    },
  ],

  codingProfiles: [
    { id: 'cp-1', platform: 'LeetCode',   url: 'https://leetcode.com/johndoe'   },
    { id: 'cp-2', platform: 'HackerRank', url: 'https://hackerrank.com/johndoe' },
  ],

  customSections: [],
}