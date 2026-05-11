import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categoryAPI, serviceAPI } from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import CategoryCard from '../../components/services/CategoryCard';
import ServiceCard from '../../components/services/ServiceCard';
import Button from '../../components/common/Button';
import heroImg from '../../assets/hero-illustration.png';
// import { categories as mockCategories, featuredServices, steps } from '../../data/mockData';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [apiCategories, setApiCategories] = useState([]);
  const [apiServices, setApiServices] = useState([]);

  const categoryIcons = {
    'web-development': '💻',
    'graphic-design': '🎨',
    'video-editing': '🎬',
    'ai-ml': '🤖',
    'mobile-apps': '📱',
    'ui-ux': '✨',
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryAPI.getAllWithServices();
        const data = response.data;
        if (data && data.length > 0) {
          const mapped = data.map(c => ({
            icon: categoryIcons[c.slug] || '📌',
            title: c.name,
            description: c.slug || 'Explore this category',
            count: (c.services && c.services.length) || 0,
          }));
          setApiCategories(mapped);
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await categoryAPI.getAllWithServices();
        const categoriesWithServices = response.data;
        
        if (categoriesWithServices && categoriesWithServices.length > 0) {
          const allServices = [];
          categoriesWithServices.forEach(category => {
            if (category.services && category.services.length > 0) {
              category.services.forEach(service => {
                allServices.push({
                  id: service.id,
                  title: service.title,
                  description: service.description,
                  image: service.imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
                  category: category.name,
                  provider: 'Loading...',
                  providerInitials: 'SP',
                  rating: service.score || 0,
                  reviewCount: service.reviewCount || 0,
                  price: service.price,
                  durationInDays: service.durationInDays,
                  badge: null,
                });
              });
            }
          });
          setApiServices(allServices);

          // Fetch provider names for each service
          const servicesWithProviders = await Promise.all(
            allServices.map(async (service) => {
              try {
                const detailResponse = await serviceAPI.getById(service.id);
                const providerName = detailResponse.data?.providerName || 'Service Provider';
                return {
                  ...service,
                  provider: providerName,
                  providerInitials: providerName.split(' ').map(n => n[0]).join(''),
                };
              } catch (err) {
                return {
                  ...service,
                  provider: 'Service Provider',
                  providerInitials: 'SP',
                };
              }
            })
          );

          setApiServices(servicesWithProviders);
        }
      } catch (err) {
        console.error('Error fetching services:', err);
      }
    };
    fetchServices();
  }, []);

  const previewCategories = apiCategories.slice(0, 3);
  const previewServices = apiServices.length > 0 ? apiServices.slice(0, 3) : [];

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

      {/* ── Popular Categories (Preview) ── */}
      <section className="categories-section section">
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
            {previewCategories.map((cat, index) => (
              <CategoryCard
                key={`${cat.title}-${index}`}
                icon={cat.icon}
                title={cat.title}
                description={cat.description}
                count={cat.count}
                delay={(index % 4) + 1}
              />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/categories" className="btn btn-secondary">
              View All Categories →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Services (Preview) ── */}
      <section className="services-section section">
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
            {previewServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/services" className="btn btn-secondary">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
