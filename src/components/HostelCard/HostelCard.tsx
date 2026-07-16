import React from 'react';
import './HostelCard.css';
import Card from '../Card/Card';
import { Hostel } from '@types/index';
import { useFavorite } from '@context/FavoriteContext';

interface HostelCardProps {
  hostel: Hostel;
  onViewDetails?: (hostelId: string) => void;
}

const HostelCard: React.FC<HostelCardProps> = ({ hostel, onViewDetails }) => {
  const { isFavorite, toggleFavorite } = useFavorite();
  const isLiked = isFavorite(hostel.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(hostel.id);
  };

  return (
    <Card
      variant="elevated"
      className="hostel-card"
      onClick={() => onViewDetails?.(hostel.id)}
    >
      <div className="hostel-card__image-container">
        <img
          src={hostel.images[0] || 'https://via.placeholder.com/300x200'}
          alt={hostel.name}
          className="hostel-card__image"
        />
        {hostel.verified && (
          <div className="hostel-card__badge">✓ Verified</div>
        )}
        <button
          className={`hostel-card__favorite ${isLiked ? 'active' : ''}`}
          onClick={handleFavorite}
          aria-label="Add to favorites"
        >
          ❤️
        </button>
      </div>

      <div className="hostel-card__content">
        <h3 className="hostel-card__title">{hostel.name}</h3>

        <div className="hostel-card__rating">
          <span className="hostel-card__stars">
            {'⭐'.repeat(Math.floor(hostel.rating))}
          </span>
          <span className="hostel-card__rating-value">
            {hostel.rating.toFixed(1)}
          </span>
          <span className="hostel-card__review-count">
            ({hostel.reviewCount})
          </span>
        </div>

        <p className="hostel-card__location">
          📍 {hostel.address}
        </p>

        <div className="hostel-card__price">
          <span className="hostel-card__price-value">
            GH₵{hostel.pricePerSemester}
          </span>
          <span className="hostel-card__price-period">/Semester</span>
        </div>

        <div className="hostel-card__facilities">
          {hostel.facilities.slice(0, 3).map((facility, idx) => (
            <span key={idx} className="hostel-card__facility-tag">
              {facility}
            </span>
          ))}
          {hostel.facilities.length > 3 && (
            <span className="hostel-card__facility-tag">+{hostel.facilities.length - 3}</span>
          )}
        </div>

        <button className="hostel-card__cta" onClick={() => onViewDetails?.(hostel.id)}>
          View Details
        </button>
      </div>
    </Card>
  );
};

export default HostelCard;