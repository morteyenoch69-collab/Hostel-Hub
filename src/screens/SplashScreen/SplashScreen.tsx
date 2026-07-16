import React, { useState } from 'react';
import './SplashScreen.css';
import Button from '@components/Button/Button';

interface SplashScreenProps {
  onGetStarted: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onGetStarted }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: '🏠',
      title: 'Find Your Perfect Hostel',
      description: 'Discover verified hostels near your location with real-time availability',
    },
    {
      icon: '📍',
      title: 'Browse & Compare',
      description: 'Compare prices, amenities, and reviews from verified hostel owners',
    },
    {
      icon: '📅',
      title: 'Easy Booking',
      description: 'Book your hostel in seconds and get instant confirmation',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="splash-screen">
      <div className="splash-screen__container">
        {/* Header */}
        <div className="splash-screen__header">
          <h1 className="splash-screen__logo">🏠 HoHostel</h1>
          <p className="splash-screen__tagline">Find Your Perfect Place</p>
        </div>

        {/* Carousel */}
        <div className="splash-screen__carousel">
          <div
            className="splash-screen__slide"
            style={{
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            {slides.map((slide, idx) => (
              <div key={idx} className="splash-screen__slide-item">
                <div className="splash-screen__icon">{slide.icon}</div>
                <h2 className="splash-screen__slide-title">{slide.title}</h2>
                <p className="splash-screen__slide-description">
                  {slide.description}
                </p>
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          <div className="splash-screen__indicators">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`splash-screen__indicator ${
                  idx === currentSlide ? 'active' : ''
                }`}
                onClick={() => setCurrentSlide(idx)}
              />
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="splash-screen__actions">
          {currentSlide < slides.length - 1 ? (
            <>
              <Button variant="ghost" fullWidth onClick={() => onGetStarted()}>
                Skip
              </Button>
              <Button variant="primary" fullWidth onClick={nextSlide}>
                Next
              </Button>
            </>
          ) : (
            <Button variant="primary" fullWidth onClick={() => onGetStarted()}>
              Get Started
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;