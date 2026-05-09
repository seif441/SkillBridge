import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import CategoryCard from '../../components/services/CategoryCard';
import ServiceCard from '../../components/services/ServiceCard';
import Button from '../../components/common/Button';
import heroImg from '../../assets/hero-illustration.png';

/* ── Mock Data ── */
const categories = [
  {
    icon: '💻',
    title: 'Web Development',
    description: 'Custom websites, web apps, and e-commerce solutions built with modern technologies.',
    count: 1240,
  },
  {
    icon: '🎨',
    title: 'Graphic Design',
    description: 'Logos, branding, illustrations, and visual content that capture your brand identity.',
    count: 890,
  },
  {
    icon: '🎬',
    title: 'Video Editing',
    description: 'Professional video production, motion graphics, and post-production services.',
    count: 650,
  },
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    description: 'Intelligent solutions, data analysis, NLP, and predictive models for your business.',
    count: 430,
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android devices.',
    count: 780,
  },
  {
    icon: '✏️',
    title: 'UI/UX Design',
    description: 'User research, wireframing, prototyping, and design systems that delight users.',
    count: 960,
  },
];

const featuredServices = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    title: 'Full-Stack Web Application Development',
    provider: 'Alex Morgan',
    providerInitials: 'AM',
    rating: 4.9,
    reviewCount: 214,
    price: 85,
    description: 'End-to-end web app development using React, Node.js, and cloud infrastructure with CI/CD pipelines.',
    badge: 'Top Rated',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    title: 'Brand Identity & Logo Design Package',
    provider: 'Sara Chen',
    providerInitials: 'SC',
    rating: 4.8,
    reviewCount: 187,
    price: 65,
    description: 'Complete brand identity including logo, color palette, typography, and brand guidelines document.',
    badge: 'Featured',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600&h=400&fit=crop',
    title: 'Cinematic Video Editing & Color Grading',
    provider: 'James Rivera',
    providerInitials: 'JR',
    rating: 4.7,
    reviewCount: 142,
    price: 70,
    description: 'Professional video editing with color grading, sound design, and motion graphics for any project.',
    badge: null,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    title: 'Custom AI Chatbot & NLP Solutions',
    provider: 'Priya Patel',
    providerInitials: 'PP',
    rating: 4.9,
    reviewCount: 98,
    price: 120,
    description: 'Build intelligent chatbots and NLP pipelines using GPT, LangChain, and custom fine-tuned models.',
    badge: 'Top Rated',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    title: 'Cross-Platform Mobile App Development',
    provider: 'David Kim',
    providerInitials: 'DK',
    rating: 4.8,
    reviewCount: 163,
    price: 95,
    description: 'React Native and Flutter apps with native performance, push notifications, and offline support.',
    badge: 'Featured',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop',
    title: 'UI/UX Design & Interactive Prototyping',
    provider: 'Emma Wilson',
    providerInitials: 'EW',
    rating: 4.9,
    reviewCount: 231,
    price: 75,
    description: 'User-centered design with interactive Figma prototypes, usability testing, and design system creation.',
    badge: null,
  },
];

const steps = [
  {
    number: 1,
    icon: '🔍',
    title: 'Search Services',
    description:
      'Browse through thousands of professional services or use our smart search to find exactly what you need.',
  },
  {
    number: 2,
    icon: '🤝',
    title: 'Connect & Collaborate',
    description:
      'Review profiles, portfolios, and ratings. Message providers directly and discuss your project requirements.',
  },
  {
    number: 3,
    icon: '🚀',
    title: 'Get It Done',
    description:
      'Hire with confidence, track progress in real-time, and pay securely once you are satisfied with the results.',
  },
];

/* ── Home Page ── */
const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  return (
    <>
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="hero-section" id="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text animate-fade-in-up">
              <h1>
                Find Skilled Service{' '}
                <span className="gradient-text">Providers Easily</span>
              </h1>
              <p>
                SkillBridge connects you with top-tier professionals across every
                creative and technical discipline. Get your projects done faster,
                better, and with confidence.
              </p>

              <div className="hero-search">
                <div className="hero-search-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search for any service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  id="hero-search-input"
                />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  id="hero-category-select"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.title} value={cat.title}>
                      {cat.title}
                    </option>
                  ))}
                </select>
                <Button variant="primary" size="sm">
                  Search
                </Button>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="hero-stat-value">12K+</span>
                  <span className="hero-stat-label">Active Freelancers</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-value">8K+</span>
                  <span className="hero-stat-label">Projects Done</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-value">98%</span>
                  <span className="hero-stat-label">Satisfaction Rate</span>
                </div>
              </div>
            </div>

            <div className="hero-image animate-fade-in-up animate-delay-2">
              <div className="hero-image-glow"></div>
              <img
                src={heroImg}
                alt="SkillBridge service marketplace illustration"
                width="560"
                height="560"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Popular Categories ── */}
      <section className="categories-section section" id="categories">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Explore</span>
            <h2 className="section-title">
              Popular <span className="gradient-text">Categories</span>
            </h2>
            <p className="section-subtitle">
              Discover top service categories and find the perfect professional
              for your next project.
            </p>
          </div>
          <div className="categories-grid">
            {categories.map((cat, index) => (
              <CategoryCard
                key={cat.title}
                icon={cat.icon}
                title={cat.title}
                description={cat.description}
                count={cat.count}
                delay={(index % 4) + 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Services ── */}
      <section className="services-section section" id="services">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Handpicked</span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Services</span>
            </h2>
            <p className="section-subtitle">
              Browse our curated selection of top-rated services from verified
              professionals ready to deliver exceptional results.
            </p>
          </div>
          <div className="services-grid">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="how-it-works section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Simple Process</span>
            <h2 className="section-title">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="section-subtitle">
              Getting started with SkillBridge is easy. Follow these three simple
              steps to find and hire the perfect professional.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <div className="step-card" key={step.number}>
                <div className="step-number">{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
