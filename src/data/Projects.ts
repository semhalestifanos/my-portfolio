export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'FeedLink: Food waste reduction application',
    description: 'FeedLink is a food-waste reduction platform aligned with UN SDG 12: Responsible Consumption and Production. It uses a real-time matching system to connect restaurants, supermarkets, and households with nearby individuals or organizations that can utilize surplus food efficiently.',
    imageUrl: '/Feedlink.jpg',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'Postgres', 'Chart.js'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.feedlink.feedlink&hl=en',
    githubUrl: 'https://github.com/semhalestifanos/feedlink-project-mobile',
  },
  {
    id: 2,
    title: 'FeedLink: Dashboard',
    description: 'The dashboard allows waste producers to list and manage surplus food in real time. It also tracks the amount of food waste saved and converts it into environmental impact metrics, such as the equivalent reduction in CO₂ emissions and other sustainability indicators. This helps users understand the positive impact of their actions and monitor their contribution to waste reduction.',
    imageUrl: '/dashboard.png',
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://feedlink-one.vercel.app/',
    githubUrl: 'https://github.com/semhalestifanos/DashboardFeedlink',
  },
  {
    id: 3,
    title: 'Feedlink App: Informational Website',
    description: 'A web platform that provides an overview of the FeedLink application, its architecture, features, and sustainability impact. Built with React and Docusaurus, it serves as a guide for users and developers to understand, navigate, and contribute to the system efficiently.',
    imageUrl: '/Website.png',
    techStack: [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'React Icons',
],

    liveUrl: 'https://feedlink-nine.vercel.app/F',
    githubUrl: 'https://github.com/semhalestifanos/feedlink-informational-website',
  },
   {
    id: 6,
    title: 'Movie recommendation Agentic AI',
    description: 'An intelligent movie recommendation system that uses agent-based AI to suggest films based on user preferences, viewing history, and contextual inputs. The system analyzes genres, ratings, and user behavior to provide personalized recommendations, enabling a more interactive and adaptive movie discovery experience.',
    imageUrl: '/movie.png',
    techStack: [
      'Python',
      'Pandas',
      'Sentence Transformers (all-MiniLM-L6-v2)',
      'ChromaDB',
      'Google ADK',
      'Gemini API',
      'Semantic Search',
      'Pickle',
    ],
    liveUrl: 'https://safimovies.netlify.app/',
    githubUrl: 'https://github.com/semhalestifanos/Movie-Reccomendation',
  },
  {
    id: 4,
    title: 'Breast Cancer Image Analysis',
    description: 'An AI-powered system that analyzes medical images to detect breast cancer. It uses image preprocessing and machine learning models to classify tumors as benign or malignant, providing interpretable results to support faster and more accurate clinical decisions.',
    imageUrl: '/breast.png',
  techStack: [
  'Python',
  'TensorFlow',
  'Keras',
  'OpenCV',
  'NumPy',
  'Pandas',
  'split-folders'
],

    liveUrl: '',
    githubUrl: 'https://github.com/semhalestifanos/Breast-Cancer-Detector',
  },
];
