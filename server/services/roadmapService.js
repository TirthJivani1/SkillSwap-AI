/**
 * SkillSwap AI - Dynamic Learning Roadmap Engine
 * Generates structured level-by-level skill roadmaps with topics, descriptions, and estimated hours.
 */

const PREDEFINED_ROADMAPS = {
  'python': {
    skillTitle: 'Python Programming',
    category: 'Programming & Tech',
    levels: [
      {
        levelNumber: 1,
        title: 'Python Basics & Fundamentals',
        description: 'Variables, data types, control flow, loops, and primitive operations.',
        difficulty: 'Beginner',
        estimatedHours: 8,
        topics: [
          { name: 'Environment Setup & Syntax', description: 'Installing Python, VS Code, running scripts and interactive shell.', resourceUrl: 'https://docs.python.org/3/tutorial/appetite.html' },
          { name: 'Variables & Data Types', description: 'Strings, Integers, Floats, Booleans, Type Casting.', resourceUrl: 'https://docs.python.org/3/tutorial/introduction.html' },
          { name: 'Conditional Statements', description: 'if, elif, else logic and Boolean comparisons.', resourceUrl: 'https://docs.python.org/3/tutorial/controlflow.html' },
          { name: 'Loops & Iteration', description: 'for loops, while loops, range(), break and continue.', resourceUrl: 'https://docs.python.org/3/tutorial/controlflow.html#for-statements' }
        ]
      },
      {
        levelNumber: 2,
        title: 'Data Structures & Functions',
        description: 'Built-in data containers and modular function architecture.',
        difficulty: 'Beginner',
        estimatedHours: 10,
        topics: [
          { name: 'Lists & Tuples', description: 'Indexing, slicing, list comprehensions, immutable tuples.', resourceUrl: 'https://docs.python.org/3/tutorial/datastructures.html' },
          { name: 'Dictionaries & Sets', description: 'Key-value pairs, hash sets, membership testing.', resourceUrl: 'https://docs.python.org/3/tutorial/datastructures.html#dictionaries' },
          { name: 'Functions & Scope', description: 'Def, arguments, *args, **kwargs, return values, LEGB scope.', resourceUrl: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions' },
          { name: 'Lambda & Higher-Order Functions', description: 'map(), filter(), reduce(), anonymous functions.', resourceUrl: 'https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions' }
        ]
      },
      {
        levelNumber: 3,
        title: 'Object-Oriented Programming (OOP)',
        description: 'Classes, inheritance, encapsulation, polymorphism, and magic methods.',
        difficulty: 'Intermediate',
        estimatedHours: 12,
        topics: [
          { name: 'Classes & Objects', description: 'Class definition, __init__ constructor, self reference, instance attributes.', resourceUrl: 'https://docs.python.org/3/tutorial/classes.html' },
          { name: 'Inheritance & Polymorphism', description: 'Parent/child classes, method overriding, super() call.', resourceUrl: 'https://docs.python.org/3/tutorial/classes.html#inheritance' },
          { name: 'Encapsulation & Properties', description: 'Private variables, @property decorators, getters and setters.', resourceUrl: 'https://docs.python.org/3/library/functions.html#property' },
          { name: 'Dunder Methods', description: '__str__, __repr__, __len__, __eq__ operator overloading.', resourceUrl: 'https://docs.python.org/3/reference/datamodel.html#special-method-names' }
        ]
      },
      {
        levelNumber: 4,
        title: 'File Handling & Exception Management',
        description: 'Reading/writing files, error catching, and custom exceptions.',
        difficulty: 'Intermediate',
        estimatedHours: 8,
        topics: [
          { name: 'File I/O Operations', description: 'open(), context manager (with open), JSON and CSV parsing.', resourceUrl: 'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files' },
          { name: 'Try-Except Blocks', description: 'Handling exceptions, try, except, else, finally blocks.', resourceUrl: 'https://docs.python.org/3/tutorial/errors.html' },
          { name: 'Modules & Packages', description: 'Importing modules, sys.path, creating custom PyPI-ready packages.', resourceUrl: 'https://docs.python.org/3/tutorial/modules.html' }
        ]
      },
      {
        levelNumber: 5,
        title: 'Web APIs & Data Processing',
        description: 'Making HTTP requests, working with REST APIs, and database integration.',
        difficulty: 'Advanced',
        estimatedHours: 14,
        topics: [
          { name: 'Requests & HTTP APIs', description: 'GET/POST requests, headers, JSON payload handling.', resourceUrl: 'https://requests.readthedocs.io/' },
          { name: 'Database Connectivity', description: 'SQLite3, PostgreSQL via psycopg2 or SQLAlchemy ORM.', resourceUrl: 'https://docs.python.org/3/library/sqlite3.html' },
          { name: 'Web Frameworks Overview', description: 'Introduction to Flask or FastAPI backend APIs.', resourceUrl: 'https://fastapi.tiangolo.com/' }
        ]
      },
      {
        levelNumber: 6,
        title: 'Advanced Python & Capstone Project',
        description: 'Concurrency, decorators, generators, and full-stack project building.',
        difficulty: 'Expert',
        estimatedHours: 20,
        topics: [
          { name: 'Decorators & Generators', description: 'Function decorators, yield statement, memory-efficient generators.', resourceUrl: 'https://docs.python.org/3/howto/functional.html' },
          { name: 'Asyncio & Concurrency', description: 'Async/await syntax, event loops, multithreading vs multiprocessing.', resourceUrl: 'https://docs.python.org/3/library/asyncio.html' },
          { name: 'Capstone Project Build', description: 'Build a production REST API / CLI application with full test coverage.', resourceUrl: 'https://docs.python.org/3/library/unittest.html' }
        ]
      }
    ]
  },
  'react.js': {
    skillTitle: 'React.js Frontend Development',
    category: 'Programming & Tech',
    levels: [
      {
        levelNumber: 1,
        title: 'React Core Concepts & JSX',
        description: 'Understanding components, JSX syntax, Virtual DOM, and rendering.',
        difficulty: 'Beginner',
        estimatedHours: 8,
        topics: [
          { name: 'JSX & Component Structure', description: 'Writing JSX, functional components, fragment usage.', resourceUrl: 'https://react.dev/learn' },
          { name: 'Props & Dynamic Rendering', description: 'Passing props, default props, destructuring, list mapping with keys.', resourceUrl: 'https://react.dev/learn/passing-props-to-a-component' },
          { name: 'Event Handling', description: 'OnClick, onChange, preventDefault, synthetic events.', resourceUrl: 'https://react.dev/learn/responding-to-events' }
        ]
      },
      {
        levelNumber: 2,
        title: 'State & Component Lifecycle',
        description: 'Managing local state with useState and handling side effects with useEffect.',
        difficulty: 'Beginner',
        estimatedHours: 10,
        topics: [
          { name: 'useState Hook', description: 'State initialization, state immutability, updater functions.', resourceUrl: 'https://react.dev/reference/react/useState' },
          { name: 'useEffect & Side Effects', description: 'Dependency arrays, cleanup functions, data fetching pattern.', resourceUrl: 'https://react.dev/reference/react/useEffect' },
          { name: 'Conditional Rendering', description: 'Ternary operators, logical AND (&&) short-circuiting.', resourceUrl: 'https://react.dev/learn/conditional-rendering' }
        ]
      },
      {
        levelNumber: 3,
        title: 'Forms, User Input & Routing',
        description: 'Controlled components, form validation, and multi-page routing with React Router.',
        difficulty: 'Intermediate',
        estimatedHours: 12,
        topics: [
          { name: 'Controlled vs Uncontrolled Forms', description: 'Form state binding, multi-input handlers, submission.', resourceUrl: 'https://react.dev/learn/sharing-state-between-components' },
          { name: 'React Router DOM', description: 'BrowserRouter, Routes, Route, Link, useNavigate, useParams.', resourceUrl: 'https://reactrouter.com/' },
          { name: 'Custom Hooks', description: 'Extracting reusable stateful logic into custom hooks.', resourceUrl: 'https://react.dev/learn/reusing-logic-with-custom-hooks' }
        ]
      },
      {
        levelNumber: 4,
        title: 'Global State Management',
        description: 'Prop drilling solutions using React Context API and Redux Toolkit.',
        difficulty: 'Intermediate',
        estimatedHours: 14,
        topics: [
          { name: 'React Context API', description: 'createContext, Provider, useContext for auth & theme state.', resourceUrl: 'https://react.dev/learn/passing-data-deeply-with-context' },
          { name: 'Redux Toolkit Fundamentals', description: 'Slices, createSlice, configureStore, useSelector, useDispatch.', resourceUrl: 'https://redux-toolkit.js.org/' }
        ]
      },
      {
        levelNumber: 5,
        title: 'Performance & Optimization',
        description: 'Memoization, lazy loading, code splitting, and bundle size reduction.',
        difficulty: 'Advanced',
        estimatedHours: 12,
        topics: [
          { name: 'useMemo & useCallback', description: 'Preventing unnecessary re-computations and function recreations.', resourceUrl: 'https://react.dev/reference/react/useMemo' },
          { name: 'React.memo & Pure Components', description: 'Component re-render optimization based on prop changes.', resourceUrl: 'https://react.dev/reference/react/memo' },
          { name: 'Code Splitting with Suspense', description: 'React.lazy dynamic imports for routes.', resourceUrl: 'https://react.dev/reference/react/lazy' }
        ]
      },
      {
        levelNumber: 6,
        title: 'Testing & Modern React Stack',
        description: 'Testing components with Vitest/RTL and deploying production SPAs.',
        difficulty: 'Expert',
        estimatedHours: 16,
        topics: [
          { name: 'React Testing Library', description: 'Unit & component integration testing, querying elements.', resourceUrl: 'https://testing-library.com/docs/react-testing-library/intro/' },
          { name: 'Production Build & Deployment', description: 'Vite build optimization, environment variables, Vercel/Netlify hosting.', resourceUrl: 'https://vitejs.dev/guide/build.html' }
        ]
      }
    ]
  }
};

const ROADMAP_CATALOG = {
  'Machine Learning': {
    category: 'Data & AI',
    topics: [
      ['Data science workflow', 'NumPy arrays and Pandas dataframes'],
      ['Data cleaning and missing values', 'Exploratory data analysis and visualization'],
      ['Supervised learning with regression', 'Classification and model evaluation'],
      ['Feature engineering and selection', 'Cross-validation and hyperparameter tuning'],
      ['Unsupervised learning and clustering', 'Model interpretation and responsible AI'],
      ['End-to-end ML pipeline', 'Deploying and monitoring a trained model']
    ]
  },
  'Node.js': {
    category: 'Programming & Tech',
    topics: [
      ['Node.js runtime and npm', 'JavaScript modules and package management'],
      ['Event loop and asynchronous JavaScript', 'Promises and async/await'],
      ['Building REST APIs with Express', 'Request validation and middleware'],
      ['Authentication with JWT', 'MongoDB integration with Mongoose'],
      ['API testing and error handling', 'Caching, logging, and performance'],
      ['Production configuration and deployment', 'Building a documented API project']
    ]
  },
  'MongoDB': {
    category: 'Programming & Tech',
    topics: [
      ['Documents, collections, and BSON', 'CRUD operations and query filters'],
      ['Data modeling and schema design', 'Embedding versus referencing documents'],
      ['Aggregation pipeline stages', 'Indexes and query performance'],
      ['Transactions and atomic operations', 'Mongoose schemas and validation'],
      ['Replica sets and backup strategies', 'Database security and access control'],
      ['Designing a production data layer', 'Building and tuning a MongoDB-backed app']
    ]
  },
  'UI/UX Design': {
    category: 'Design & Creative',
    topics: [
      ['User-centered design principles', 'User interviews and research synthesis'],
      ['Personas, journeys, and problem statements', 'Information architecture and user flows'],
      ['Wireframes and low-fidelity prototyping', 'Visual hierarchy and layout fundamentals'],
      ['Figma components and auto layout', 'Interactive prototypes and usability tests'],
      ['Design systems and accessibility', 'Developer handoff and design iteration'],
      ['Portfolio case study storytelling', 'Designing and testing a complete product flow']
    ]
  },
  'Cyber Security': {
    category: 'Programming & Tech',
    topics: [
      ['Networking and internet protocols', 'Linux command line and system fundamentals'],
      ['Security principles and threat modeling', 'Common web vulnerabilities and defenses'],
      ['Identity, authentication, and authorization', 'Encryption, hashing, and key management'],
      ['Secure configuration and patch management', 'Security monitoring and log analysis'],
      ['Incident response and risk assessment', 'Ethical testing in authorized lab environments'],
      ['Security assessment report writing', 'Hardening a sample application and infrastructure']
    ]
  },
  'Graphic Design': {
    category: 'Design & Creative',
    topics: [
      ['Design principles and visual hierarchy', 'Color theory and palette building'],
      ['Typography and type pairing', 'Grid systems and composition'],
      ['Vector illustration with Illustrator', 'Image editing with Photoshop'],
      ['Logo design and brand identity', 'Preparing assets for print and digital use'],
      ['Design systems and creative direction', 'Critique, iteration, and client presentation'],
      ['Building a cohesive brand kit', 'Creating and presenting a portfolio project']
    ]
  },
  'Video Editing': {
    category: 'Design & Creative',
    topics: [
      ['Editing workflow and media organization', 'Timeline, tracks, and basic cuts'],
      ['Pacing, continuity, and transitions', 'Audio cleanup and sound design'],
      ['Color correction and color grading', 'Titles, captions, and motion graphics'],
      ['Story structure and montage techniques', 'Multicam editing and keyframes'],
      ['Export settings for web and social platforms', 'Review workflow and revision management'],
      ['Planning a short-form production', 'Editing, polishing, and delivering a finished video']
    ]
  },
  'Public Speaking': {
    category: 'Personal Development',
    topics: [
      ['Audience awareness and speaking goals', 'Managing nerves and building confidence'],
      ['Structuring a clear central message', 'Openings, transitions, and conclusions'],
      ['Voice, pace, and purposeful pauses', 'Body language and eye contact'],
      ['Using stories and examples effectively', 'Designing clear presentation slides'],
      ['Handling questions and audience interaction', 'Persuasive speaking and adapting in the moment'],
      ['Rehearsal and feedback techniques', 'Delivering and reviewing a recorded presentation']
    ]
  },
  'Data Structures & Algorithms': {
    category: 'Programming & Tech',
    topics: [
      ['Complexity analysis and Big O', 'Arrays, strings, and hash maps'],
      ['Stacks, queues, and linked lists', 'Recursion and backtracking'],
      ['Binary trees and binary search trees', 'Heaps, priority queues, and tries'],
      ['Graphs, traversals, and shortest paths', 'Sorting and binary search patterns'],
      ['Greedy algorithms and dynamic programming', 'Recognizing patterns in interview problems'],
      ['Algorithm design and trade-off analysis', 'Timed problem solving and solution review']
    ]
  },
  'Deep Learning': {
    category: 'Data & AI',
    topics: [
      ['Tensor operations and neural network basics', 'Gradient descent and backpropagation'],
      ['Building models with PyTorch or TensorFlow', 'Loss functions and optimizers'],
      ['Convolutional neural networks for vision', 'Data augmentation and transfer learning'],
      ['Sequence models and attention', 'Transformer architecture fundamentals'],
      ['Regularization and training diagnostics', 'Model evaluation and responsible deployment'],
      ['Training an end-to-end deep learning model', 'Serving and documenting model predictions']
    ]
  },
  'Docker & Kubernetes': {
    category: 'Programming & Tech',
    topics: [
      ['Containers, images, and registries', 'Writing Dockerfiles and building images'],
      ['Volumes, networking, and Compose', 'Container health checks and configuration'],
      ['Kubernetes pods and deployments', 'Services, ingress, and service discovery'],
      ['ConfigMaps, secrets, and persistent storage', 'Scaling, rolling updates, and rollbacks'],
      ['Helm charts and resource management', 'Cluster observability and security basics'],
      ['Containerizing and deploying an application', 'Automating a release workflow']
    ]
  },
  'Spanish Language': {
    category: 'Languages',
    topics: [
      ['Spanish pronunciation and spelling', 'Greetings, introductions, and essential phrases'],
      ['Nouns, articles, and adjective agreement', 'Present tense regular verbs'],
      ['Common irregular verbs and questions', 'Everyday vocabulary for food and travel'],
      ['Past tense: preterite and imperfect', 'Listening practice and conversational responses'],
      ['Future and conditional expressions', 'Reading short texts and expressing opinions'],
      ['Conversation strategies and fluency practice', 'Planning and delivering a short Spanish presentation']
    ]
  },
  'Digital Marketing': {
    category: 'Business & Marketing',
    topics: [
      ['Audience research and customer personas', 'Marketing goals and funnel fundamentals'],
      ['Content strategy and editorial planning', 'Search intent and keyword research'],
      ['On-page SEO and technical basics', 'Social media channel and content planning'],
      ['Paid campaign structure and ad creative', 'Email marketing and audience segmentation'],
      ['Analytics, attribution, and conversion metrics', 'Experiment design and campaign optimization'],
      ['Integrated campaign planning', 'Reporting results and building a campaign portfolio']
    ]
  },
  'Java': {
    category: 'Programming & Tech',
    topics: [
      ['JDK, JVM, and Java project setup', 'Types, operators, and control flow'],
      ['Classes, objects, and constructors', 'Inheritance, interfaces, and polymorphism'],
      ['Collections framework and generics', 'Exceptions and defensive programming'],
      ['Streams, lambdas, and functional interfaces', 'File I/O and data persistence'],
      ['Concurrency and thread safety', 'Unit testing and build tools'],
      ['Designing a layered Java application', 'Packaging and deploying a Java project']
    ]
  },
  'Flutter & Dart': {
    category: 'Programming & Tech',
    topics: [
      ['Dart syntax, types, and null safety', 'Functions, collections, and classes in Dart'],
      ['Flutter widgets and the widget tree', 'Layouts, themes, and responsive design'],
      ['Stateful widgets and state management', 'Navigation and form validation'],
      ['REST API integration and JSON models', 'Local persistence and app lifecycle'],
      ['Testing, accessibility, and performance', 'Platform configuration and app release builds'],
      ['Building a cross-platform app', 'Publishing and presenting a complete mobile project']
    ]
  },
  'Financial Literacy': {
    category: 'Personal Development',
    topics: [
      ['Income, expenses, and cash flow', 'Building a realistic personal budget'],
      ['Emergency funds and savings goals', 'Banking, interest, and account fees'],
      ['Credit scores, borrowing, and debt', 'Understanding insurance and financial risk'],
      ['Investing fundamentals and asset classes', 'Compounding, diversification, and time horizons'],
      ['Taxes, fees, and common financial scams', 'Evaluating financial products and trade-offs'],
      ['Creating a personal financial plan', 'Tracking progress and adapting long-term goals']
    ]
  },
  'Prompt Engineering': {
    category: 'Data & AI',
    topics: [
      ['LLM capabilities and limitations', 'Writing clear instructions and context'],
      ['Few-shot examples and structured outputs', 'Prompt decomposition and iterative refinement'],
      ['System prompts and reusable templates', 'Grounding responses with supplied context'],
      ['Tool calling and multi-step workflows', 'Retrieval-augmented generation fundamentals'],
      ['Evaluating quality, bias, and hallucinations', 'Prompt security and safe input handling'],
      ['Designing an evaluated AI workflow', 'Documenting prompts and measuring outcomes']
    ]
  },
  'Product Management': {
    category: 'Business & Marketing',
    topics: [
      ['Product lifecycle and product manager role', 'Customer discovery and problem interviews'],
      ['Personas, user journeys, and opportunity framing', 'Writing outcome-focused product requirements'],
      ['Prioritization frameworks and roadmapping', 'User stories and acceptance criteria'],
      ['Agile planning and cross-functional delivery', 'Prototyping and validating product ideas'],
      ['Product analytics and success metrics', 'Launch planning and stakeholder communication'],
      ['Building a product strategy case study', 'Presenting decisions, outcomes, and next steps']
    ]
  }
};

const ROADMAP_LEVEL_TITLES = [
  'Foundations',
  'Core Concepts',
  'Practical Skills',
  'Tools & Workflows',
  'Advanced Practice',
  'Capstone'
];

const ROADMAP_DIFFICULTIES = [
  'Beginner',
  'Beginner',
  'Intermediate',
  'Intermediate',
  'Advanced',
  'Expert'
];

function getAvailableRoadmapSkills() {
  return [
    ...Object.entries(PREDEFINED_ROADMAPS).map(([name, roadmap]) => ({
      name: name === 'python' ? 'Python' : name,
      category: roadmap.category
    })),
    ...Object.entries(ROADMAP_CATALOG).map(([name, roadmap]) => ({
      name,
      category: roadmap.category
    }))
  ];
}

function generateRoadmapForSkill(skillTitle, userId) {
  const normalizedKey = skillTitle.toLowerCase().trim();
  const existingTemplate = PREDEFINED_ROADMAPS[normalizedKey];

  if (existingTemplate) {
    return {
      user: userId,
      skillTitle: existingTemplate.skillTitle,
      category: existingTemplate.category,
      currentLevel: 1,
      levels: existingTemplate.levels
    };
  }

  const catalogSkill = Object.keys(ROADMAP_CATALOG).find(
    name => name.toLowerCase() === normalizedKey
  );
  if (catalogSkill) {
    const template = ROADMAP_CATALOG[catalogSkill];
    return {
      user: userId,
      skillTitle: catalogSkill,
      category: template.category,
      currentLevel: 1,
      levels: template.topics.map((topics, index) => ({
        levelNumber: index + 1,
        title: `${catalogSkill} ${ROADMAP_LEVEL_TITLES[index]}`,
        description: `Build ${ROADMAP_LEVEL_TITLES[index].toLowerCase()} skills in ${catalogSkill}.`,
        difficulty: ROADMAP_DIFFICULTIES[index],
        estimatedHours: 6 + index * 2,
        topics: topics.map(name => ({
          name,
          description: `Learn and practice ${name.toLowerCase()} for ${catalogSkill}.`,
          completed: false
        }))
      }))
    };
  }

  // Generic 6-level generator for any arbitrary skill
  return {
    user: userId,
    skillTitle: skillTitle,
    category: 'General Development',
    currentLevel: 1,
    levels: [
      {
        levelNumber: 1,
        title: `${skillTitle} Fundamentals & Core Syntax`,
        description: `Introduction to foundational principles, basic syntax, and setup for ${skillTitle}.`,
        difficulty: 'Beginner',
        estimatedHours: 6,
        topics: [
          { name: 'Overview & Setup', description: 'Tooling, configuration, and hello-world execution.', completed: false },
          { name: 'Core Building Blocks', description: 'Primary syntax, variables, and essential patterns.', completed: false },
          { name: 'Basic Operations', description: 'Common workflows and fundamental operations.', completed: false }
        ]
      },
      {
        levelNumber: 2,
        title: `Intermediate ${skillTitle} Concepts`,
        description: `Building practical features and understanding structured logic in ${skillTitle}.`,
        difficulty: 'Beginner',
        estimatedHours: 8,
        topics: [
          { name: 'Data Management', description: 'Structuring state and data effectively.', completed: false },
          { name: 'Modular Architecture', description: 'Organizing code into clean, reusable modules.', completed: false },
          { name: 'Error Handling', description: 'Catching runtime exceptions and debugging strategies.', completed: false }
        ]
      },
      {
        levelNumber: 3,
        title: 'Practical Workflows & Libraries',
        description: 'Integrating popular libraries and ecosystem tooling.',
        difficulty: 'Intermediate',
        estimatedHours: 10,
        topics: [
          { name: 'Ecosystem Overview', description: 'Top third-party libraries and extensions.', completed: false },
          { name: 'API & Integration', description: 'Connecting with external services and data sources.', completed: false }
        ]
      },
      {
        levelNumber: 4,
        title: 'Architecture & Design Patterns',
        description: 'Applying clean code principles and scalable architectural patterns.',
        difficulty: 'Intermediate',
        estimatedHours: 12,
        topics: [
          { name: 'Design Patterns', description: 'Common architectural patterns and best practices.', completed: false },
          { name: 'State & Resource Management', description: 'Managing lifecycle and memory efficiently.', completed: false }
        ]
      },
      {
        levelNumber: 5,
        title: 'Optimization & Security',
        description: 'Performance tuning, security considerations, and production readiness.',
        difficulty: 'Advanced',
        estimatedHours: 14,
        topics: [
          { name: 'Performance Profiling', description: 'Identifying bottlenecks and optimizing execution.', completed: false },
          { name: 'Security Best Practices', description: 'Protecting against common vulnerabilities.', completed: false }
        ]
      },
      {
        levelNumber: 6,
        title: 'Mastery & Capstone Project',
        description: `Building a complex real-world project demonstrating complete mastery of ${skillTitle}.`,
        difficulty: 'Expert',
        estimatedHours: 20,
        topics: [
          { name: 'Capstone Implementation', description: 'End-to-end full-scale application development.', completed: false },
          { name: 'Deployment & CI/CD', description: 'Publishing and maintaining the application.', completed: false }
        ]
      }
    ]
  };
}

module.exports = {
  generateRoadmapForSkill,
  getAvailableRoadmapSkills
};
