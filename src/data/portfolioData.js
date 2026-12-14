/**
 * Central Portfolio Data File
 * ---------------------------
 * Edit this file to update personal info, skills, projects, timeline entries,
 * achievements, certificates, and social links without touching component code.
 */

export const PERSONAL_INFO = {
  name: 'Ryan Bobby',
  monogram: 'RB',
  title: 'Student Developer',
  rotatingTitles: [
    'Student Developer',
    'Creative Thinker',
    'Future Software Engineer',
    'Technology Enthusiast'
  ],
  branch: 'Computer Science Engineering',
  degree: 'B.Tech Computer Science Engineering',
  college: 'Amal Jyothi College of Engineering',
  academicYear: 'First Year',
  location: 'Kerala, India',
  heroDescription:
    "I'm a Computer Science Engineering student at Amal Jyothi College of Engineering, passionate about technology, programming, and building creative digital experiences. I'm constantly exploring new technologies and developing my skills.",
  aboutParagraphs: [
    "Hey! I'm Ryan Bobby, a first-year Computer Science Engineering student at Amal Jyothi College of Engineering, Kerala.",
    "I'm passionate about technology, programming, and exploring innovative ideas. I enjoy learning new technologies, experimenting with creative solutions, and continuously improving my development skills.",
    "Beyond technology, I'm also passionate about basketball, which has helped me develop teamwork, discipline, and a competitive mindset.",
    'My goal is to become a skilled developer and create meaningful digital experiences.'
  ],
  profileImage: null, // Replace with image path/URL when ready; null renders [Profile Image] placeholder
  profileImagePlaceholder: '[Profile Image]',
  resumeUrl: null, // Replace with PDF path/URL when ready; null shows [Your Resume PDF] notice
  resumePlaceholder: '[Your Resume PDF]',
  email: '[Your Email]',
  socials: {
    github: {
      label: 'GitHub',
      url: null, // Replace with real URL when available
      placeholder: '[GitHub Profile URL]'
    },
    linkedin: {
      label: 'LinkedIn',
      url: null,
      placeholder: '[LinkedIn Profile URL]'
    },
    instagram: {
      label: 'Instagram',
      url: null,
      placeholder: '[Instagram Profile URL]'
    },
    email: {
      label: 'Email',
      url: null,
      placeholder: '[Your Email]'
    }
  }
};

export const ABOUT_CARDS = [
  { label: 'Name', value: 'Ryan Bobby', icon: 'User' },
  { label: 'Education', value: 'B.Tech Computer Science Engineering', icon: 'GraduationCap' },
  { label: 'College', value: 'Amal Jyothi College of Engineering', icon: 'Building2' },
  { label: 'Year', value: 'First Year', icon: 'Calendar' },
  { label: 'Location', value: 'Kerala, India', icon: 'MapPin' },
  { label: 'Current Role', value: 'Student Developer', icon: 'Terminal' }
];

/**
 * Skills Data
 * Allowed stage labels: 'Learning' | 'Practicing' | 'Exploring'
 * Add new skill objects to this array to expand the grid.
 */
export const SKILLS = [
  {
    id: 'html',
    name: 'HTML',
    stage: 'Practicing',
    category: 'Structure',
    description: 'Crafting semantic, accessible document structures and clean markup for modern web interfaces.',
    focusAreas: ['Semantic Tags', 'Accessibility', 'Forms & Media']
  },
  {
    id: 'css',
    name: 'CSS',
    stage: 'Practicing',
    category: 'Styling',
    description: 'Designing responsive layouts, custom animations, glassmorphism, and modern design systems.',
    focusAreas: ['Flexbox & Grid', 'Animations', 'Responsive Design']
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    stage: 'Learning',
    category: 'Logic',
    description: 'Building interactive client-side behavior, DOM manipulation, and asynchronous web logic.',
    focusAreas: ['ES6+ Syntax', 'DOM & Events', 'Async Logic']
  },
  {
    id: 'react',
    name: 'React',
    stage: 'Exploring',
    category: 'Framework',
    description: 'Developing component-driven user interfaces with state management and smooth motion.',
    focusAreas: ['Components', 'Hooks & State', 'UI Architecture']
  }
];

/**
 * Projects Data
 * Editable placeholders — replace with real project details, images, and URLs when ready.
 */
export const PROJECTS = [
  {
    id: 'project-01',
    number: '01',
    title: '[Project Name]',
    description: '[Project Description]',
    techStack: ['[Technology Stack]', 'HTML', 'CSS'],
    image: null,
    imagePlaceholder: '[Project Image]',
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: true
  },
  {
    id: 'project-02',
    number: '02',
    title: '[Project Name]',
    description: '[Project Description]',
    techStack: ['[Technology Stack]', 'JavaScript'],
    image: null,
    imagePlaceholder: '[Project Image]',
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: true
  },
  {
    id: 'project-03',
    number: '03',
    title: '[Project Name]',
    description: '[Project Description]',
    techStack: ['[Technology Stack]', 'React'],
    image: null,
    imagePlaceholder: '[Project Image]',
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: true
  }
];

/**
 * Experience & Journey Timeline
 * Includes verified current academic journey plus clearly marked editable placeholders.
 */
export const JOURNEY_ITEMS = [
  {
    id: 'btech-first-year',
    period: 'Present — First Year',
    title: 'First Year – B.Tech Computer Science Engineering',
    organization: 'Amal Jyothi College of Engineering, Kerala',
    type: 'Education & Development',
    isPlaceholder: false,
    highlights: [
      'Learning web development fundamentals across HTML, CSS, JavaScript, and React.',
      'Exploring programming concepts and modern software technologies.',
      'Focused on personal growth, problem-solving, and continuous skill development.'
    ]
  },
  {
    id: 'placeholder-workshops',
    period: '[Date / Timeline]',
    title: '[Workshops & Technical Events]',
    organization: '[Organization / Institution]',
    type: 'Workshops',
    isPlaceholder: true,
    highlights: [
      '[Add details about workshops attended or technical sessions completed.]'
    ]
  },
  {
    id: 'placeholder-clubs',
    period: '[Date / Timeline]',
    title: '[Technical Club Memberships & Volunteering]',
    organization: '[Club / Community Name]',
    type: 'Community & Leadership',
    isPlaceholder: true,
    highlights: [
      '[Add technical club roles, leadership positions, or volunteering contributions here.]'
    ]
  },
  {
    id: 'placeholder-internships',
    period: '[Date / Timeline]',
    title: '[Internships & Professional Experience]',
    organization: '[Company / Organization]',
    type: 'Future Milestone',
    isPlaceholder: true,
    highlights: [
      '[Editable placeholder for future internships and professional engineering roles.]'
    ]
  }
];

/**
 * Achievements & Milestones
 */
export const ACHIEVEMENTS = [
  {
    id: 'basketball-nationals',
    title: 'Basketball Nationals',
    category: 'Sports Achievement',
    featured: true,
    isPlaceholder: false,
    description:
      'Represented at the national level in basketball, demonstrating dedication, discipline, teamwork, and competitive spirit.',
    tags: ['National Level', 'Teamwork', 'Discipline', 'Competitive Spirit']
  },
  {
    id: 'placeholder-tech-comp',
    title: '[Technical Competitions & Hackathons]',
    category: 'Technical Milestone',
    featured: false,
    isPlaceholder: true,
    description: '[Editable placeholder for future hackathons, coding competitions, and technical awards.]',
    tags: ['[Event Name]', '[Year]']
  },
  {
    id: 'placeholder-academic',
    title: '[Academic & Sports Recognitions]',
    category: 'Awards & Recognitions',
    featured: false,
    isPlaceholder: true,
    description: '[Editable placeholder for academic accomplishments, future sports achievements, and recognitions.]',
    tags: ['[Award Title]', '[Organization]']
  }
];

/**
 * Certificates & Workshops
 * Add additional certificate objects here. Provide `image` and `downloadUrl` when real files exist.
 */
export const CERTIFICATES = [
  {
    id: 'google-ai-workshop',
    title: 'Google AI Workshop',
    issuer: 'Google',
    date: '[Date Placeholder]',
    description:
      'Participated in a Google AI workshop focused on exploring artificial intelligence concepts and applications.',
    image: null, // Set to '/certificates/google-ai.png' when a real image is added
    imagePlaceholder: '[Certificate Image Placeholder]',
    downloadUrl: null, // Set to real file URL when available
    isPlaceholder: false
  },
  {
    id: 'certificate-placeholder-02',
    title: '[Additional Certificate / Workshop]',
    issuer: '[Issuing Organization]',
    date: '[Date Placeholder]',
    description: '[Editable placeholder for upcoming certifications, online courses, or technical workshops.]',
    image: null,
    imagePlaceholder: '[Certificate Image Placeholder]',
    downloadUrl: null,
    isPlaceholder: true
  }
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];
