export const PHOTO_SOURCES = ['/profile.jpg', '/IMG_E0369.JPG']

export const PORTFOLIO_DATA = {
  'About Me': {
    summary:
      'B.Tech Computer Science Engineering student (Gurugram, Haryana) building backend services, RESTful APIs, real-time AI voice integrations, and full-stack web workflows with Python, FastAPI, SQLAlchemy, SQLite, HTML, CSS, and JavaScript.',
    highlights: [
      'Seeking Software / Web Development Internship opportunities',
      'Hands-on webhook handling, SIP routing, and EDA workflows',
      'Email: sunidhikamboj37@gmail.com | +91 9996683915'
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/sunidhikamboj37-hub' },
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/sunidhi-kamboj-9586b6382'
      }
    ]
  },
  'My Skills': {
    categories: {
      'Languages & Web': ['Python', 'C', 'HTML', 'CSS', 'JavaScript'],
      'Backend & AI': [
        'FastAPI',
        'REST APIs',
        'Pydantic',
        'Webhooks',
        'Vapi AI',
        'Render'
      ],
      'Data & Tools': [
        'SQLite',
        'SQLAlchemy',
        'Excel',
        'Git',
        'GitHub',
        'VS Code'
      ],
      'Core CS': ['DSA', 'OOP', 'Telephony / SIP', 'EDA']
    }
  },
  Projects: {
    items: [
      {
        name: 'Adesh Hospital — AI Voice Agent',
        stack: ['Python', 'FastAPI', 'Vapi AI', 'SQLite', 'Render'],
        repo: 'https://github.com/sunidhikamboj37-hub/Ai-voice-assistant',
        details: [
          'Hands-free appointment booking, availability checks, and cancellations via async REST endpoints.',
          'Configured telephony webhooks, custom server URLs, and SIP URI routing; verified payloads in Swagger/OpenAPI.'
        ]
      },
      {
        name: 'Consultancy Service Request & Status Portal',
        stack: ['FastAPI', 'SQLAlchemy', 'SQLite', 'HTML/CSS/JS', 'Pydantic'],
        repo: 'https://github.com/sunidhikamboj37-hub/consultancy-portal',
        details: [
          'Generates unique tracking codes (MMC-XXXXXX) with intake, status lookup, and admin views.',
          'Relational Client & ServiceRequest models with POST, GET, PATCH endpoints and stage updates (New, In Review, Proposal Sent, Completed).'
        ]
      }
    ]
  },
  Experience: {
    items: [
      {
        role: 'Data Analyst Intern',
        org: 'Bluestock',
        points: [
          'Cleaned and structured raw datasets using Python and Excel.',
          'Ran Exploratory Data Analysis (EDA) and built interactive dashboards.'
        ]
      },
      {
        role: 'Social Media Marketing Intern',
        org: 'IU Marketing Company',
        points: [
          'Supported digital campaign strategies and tracked engagement metrics across channels.'
        ]
      }
    ]
  },
  Education: {
    items: [
      {
        degree: 'B.Tech in Computer Science and Engineering',
        org: 'IILM University (2025–2029)',
        meta: 'CGPA: 7.86'
      },
      {
        degree: 'Senior Secondary & High School',
        org: 'The Genius School & St. Xavier',
        meta: 'Foundations'
      }
    ],
    certifications: [
      'GenAI Data Analytics — Tata iQ',
      'Technology Job Simulation — Deloitte',
      'Generative AI Mastermind — Outskill'
    ]
  }
}
