import fraudImage from '../assets/images/project-fraud.svg';
import bookingImage from '../assets/images/project-booking.svg';
import portfolioImage from '../assets/images/project-portfolio.svg';

// Project content is centralized here so cards stay easy to edit without touching the UI.
export const projects = [
  {
    title: 'Mule Money Fraud Detector',
    eyebrow: 'FinTech Intelligence',
    description:
      'A data-driven fraud screening concept that analyzes transaction flows and highlights suspicious money-mule patterns from uploaded records.',
    image: fraudImage,
    stack: ['JavaScript', 'CSV Analysis', 'Graphs', 'Detection Logic'],
    githubUrl: 'https://github.com/Raman-Katiyar',
    liveUrl: '',
  },
  {
    title: 'WanderLust Booking Platform',
    eyebrow: 'Travel Product',
    description:
      'A booking experience inspired by modern hospitality products, designed around discovery, listing clarity, and clean purchase intent flows.',
    image: bookingImage,
    stack: ['React UI', 'MongoDB', 'Express', 'Responsive Design'],
    githubUrl: 'https://github.com/Raman-Katiyar',
    liveUrl: '',
  },
  {
    title: 'Premium Portfolio System',
    eyebrow: 'Personal Brand',
    description:
      'A minimal portfolio architecture focused on strong typography, intentional spacing, and restrained interaction design for a premium presentation.',
    image: portfolioImage,
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/Raman-Katiyar',
    liveUrl: '',
  },
];

export const stats = [
  { label: 'Years of learning', value: '2+' },
  { label: 'Projects completed', value: '8+' },
  { label: 'Technologies used', value: '12+' },
];

export const services = [
  {
    title: 'Web Development',
    description:
      'Building fast, responsive, and maintainable frontend experiences with strong attention to structure and performance.',
  },
  {
    title: 'UI/UX Design',
    description:
      'Turning rough ideas into clean interfaces with strong hierarchy, readable layouts, and deliberate interaction patterns.',
  },
  {
    title: 'SEO Optimization',
    description:
      'Improving discoverability through semantic markup, lightweight delivery, and content structures that support visibility.',
  },
];
