import { Project } from '../types'

export const initialProjects: Project[] = [
  {
    id: 'proj-speak-karo',
    title: 'Speak Karo — AI Communication Trainer',
    category: 'AI Tools',
    description: 'An AI-powered platform to help freshers and job seekers improve their communication skills through interview practice, group discussions, and personalized feedback.',
    techStack: ['React', 'Node.js', 'MongoDB', 'AI APIs', 'Speech Recognition'],
    githubUrl: 'https://github.com/genoidtech',
    liveUrl: 'https://youtube.com/@genoidtech',
    imageUrl: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80',
    bannerType: 'speak-karo',
    isFeatured: true,
    highlights: [
      'AI HR evaluator & GD practice',
      'Speech & grammar feedback',
      'Builds confidence & body language'
    ]
  },
  {
    id: 'proj-voxcart',
    title: 'VoxCart — Voice-Assisted E-commerce',
    category: 'Full-Stack Web',
    description: 'An accessibility-focused shopping platform designed for visually impaired users, featuring voice-based navigation, product search, and shopping assistance.',
    techStack: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'Voice API'],
    githubUrl: 'https://github.com/genoidtech',
    liveUrl: 'https://youtube.com/@genoidtech',
    imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    bannerType: 'voxcart',
    isFeatured: true,
    highlights: [
      'Voice controlled navigation',
      'Product search & details',
      'Accessible and user-friendly'
    ]
  },
  {
    id: 'proj-semiconductor',
    title: 'Semiconductor Yield Prediction',
    category: 'Machine Learning',
    description: 'A machine learning model that analyzes semiconductor sensor data to classify manufacturing outcomes as Pass or Fail, using various ML algorithms and SMOTE for better accuracy.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SMOTE'],
    githubUrl: 'https://github.com/genoidtech',
    liveUrl: 'https://youtube.com/@genoidtech',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    bannerType: 'semiconductor',
    isFeatured: true,
    highlights: [
      'Data preprocessing & feature scaling',
      'Model training (RF, SVM, GaussianNB)',
      'Improved accuracy with SMOTE'
    ]
  },
  {
    id: 'proj-sales-analytics',
    title: 'Sales Analytics Dashboard',
    category: 'Data Analytics',
    description: 'A data analytics project to clean sales data, analyze product performance, compare revenue, and identify valuable business insights for better decision-making.',
    techStack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Power BI'],
    githubUrl: 'https://github.com/genoidtech',
    liveUrl: 'https://youtube.com/@genoidtech',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    bannerType: 'sales-analytics',
    isFeatured: true,
    highlights: [
      'Data cleaning & transformation',
      'Exploratory data analysis',
      'Visualizations & insights'
    ]
  },
  {
    id: 'proj-handwritten-recognition',
    title: 'Handwritten Word Recognition',
    category: 'AI Tools',
    description: 'A deep learning project using CRNN architecture and CTC loss to recognize handwritten words from images with high accuracy.',
    techStack: ['Python', 'Deep Learning', 'CRNN', 'CTC Loss', 'OpenCV'],
    githubUrl: 'https://github.com/genoidtech',
    liveUrl: 'https://youtube.com/@genoidtech',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    bannerType: 'handwritten-recognition',
    isFeatured: true,
    highlights: [
      'CRNN + CTC model',
      'IAM Words dataset',
      'Text recognition & prediction'
    ]
  },
  {
    id: 'proj-genoid-platform',
    title: 'Genoid Tech — IT Solutions Platform',
    category: 'Full-Stack Web',
    description: 'A company website showcasing our IT services, AI solutions, website and application development, and educational initiatives.',
    techStack: ['React', 'Tailwind CSS', 'Next.js', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/genoidtech',
    liveUrl: 'https://youtube.com/@genoidtech',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    bannerType: 'genoid-platform',
    isFeatured: true,
    highlights: [
      'Service pages & company information',
      'Responsive and modern UI',
      'Contact & inquiry system'
    ]
  }
]
