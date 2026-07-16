import React from 'react';
import './FilterPanel.css';
import { SearchFilters } from '@types/index';
import Input from '../Input/Input';
import Button from '../Button/Button';

interface FilterPanelProps {
  filters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
  onApply: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
  onApply,
}) => {
  return (
    <div className="filter-panel">
      <div className="filter-panel__section">
        <h4 className="filter-panel__title">Price Range</h4>
        <div className="filter-panel__range">
          <Input
            type="number"
            placeholder="Min"
            value={filters.priceMin || ''}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                priceMin: e.target.value ? parseFloat(e.target.value) : undefined,
              })
            }
          />
          <span>-</span>
          <Input
            type="number"
            placeholder="Max"
            value={filters.priceMax || ''}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                priceMax: e.target.value ? parseFloat(e.target.value) : undefined,
              })
            }
          />
        </div>
      </div>

      <div className="filter-panel__section">
        <h4 className="filter-panel__title">Gender</h4>
        <div className="filter-panel__options">
          {['male', 'female', 'mixed'].map((gender) => (
            <label key={gender} className="filter-panel__option">
              <input
                type="radio"
                name="gender"
                value={gender}
                checked={filters.gender === gender}
                onChange={(e) =>
                  onFilterChange({
                    ...filters,
                    gender: e.target.value as any,
                  })
                }
              />
              <span>{gender.charAt(0).toUpperCase() + gender.slice(1)}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-panel__section">
        <h4 className="filter-panel__title">Amenities</h4>
        <div className="filter-panel__options">
          {['WiFi', 'Water', 'Electricity', 'CCTV', 'Kitchen', 'Parking'].map(
            (amenity) => (
              <label key={amenity} className="filter-panel__option">
                <input
                  type="checkbox"
                  checked={filters.amenities?.includes(amenity) || false}
                  onChange={(e) => {
                    const amenities = filters.amenities || [];
                    const updated = e.target.checked
                      ? [...amenities, amenity]
                      : amenities.filter((a) => a !== amenity);
                    onFilterChange({ ...filters, amenities: updated });
                  }}
                />
                <span>{amenity}</span>
              </label>
            )
          )}
        </div>
      </div>

      <Button variant="primary" fullWidth onClick={onApply}>
        Apply Filters
      </Button>
    </div>
  );
};

export default FilterPanel;