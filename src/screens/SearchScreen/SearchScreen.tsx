import React, { useState } from 'react';
import './SearchScreen.css';
import Input from '@components/Input/Input';
import Button from '@components/Button/Button';
import FilterPanel from '@components/Filters/FilterPanel';
import HostelCard from '@components/HostelCard/HostelCard';
import BottomNav from '@components/Navigation/BottomNav';
import { SearchFilters, Hostel } from '@types/index';

interface SearchScreenProps {
  onNavigate: (screen: string) => void;
  onViewHostel: (hostelId: string) => void;
}

const SearchScreen: React.FC<SearchScreenProps> = ({ onNavigate, onViewHostel }) => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    sortBy: 'popular',
  });

  // Mock search results
  const results: Hostel[] = [
    {
      id: '1',
      name: 'Green Haven Hostel',
      address: 'Lartebiokorshie, Ho',
      location: { latitude: 6.1256, longitude: -0.4676 },
      images: ['https://via.placeholder.com/300x200?text=Green+Haven'],
      rating: 4.8,
      reviewCount: 245,
      pricePerSemester: 2500,
      pricePerYear: 4500,
      facilities: ['WiFi', 'Water', 'Electricity', 'CCTV', 'Kitchen'],
      roomTypes: [
        { id: '1', name: 'Male', capacity: 4, availableRooms: 3, totalRooms: 10, price: 2500 },
      ],
      owner: { id: '1', name: 'John Owner', email: 'john@example.com', phone: '0123456789' },
      verified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onNavigate(tabId);
  };

  return (
    <div className="search-screen">
      <div className="search-screen__content">
        {/* Header */}
        <div className="search-screen__header">
          <h1 className="search-screen__title">🔍 Search Hostels</h1>
        </div>

        {/* Search Bar */}
        <div className="search-screen__search-bar">
          <Input
            type="text"
            placeholder="Search by location, hostel name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon="🔍"
          />
          <Button variant="primary" onClick={() => {}}>Search</Button>
        </div>

        <div className="search-screen__container">
          {/* Filters Panel */}
          {showFilters && (
            <div className="search-screen__filters">
              <FilterPanel
                filters={filters}
                onFilterChange={setFilters}
                onApply={() => setShowFilters(false)}
              />
            </div>
          )}

          {/* Results */}
          <div className="search-screen__results">
            <div className="search-screen__results-header">
              <p className="search-screen__result-count">
                Found {results.length} hostels
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                {showFilters ? '✕ Close Filters' : '⚙️ Filters'}
              </Button>
            </div>

            <div className="search-screen__hostel-list">
              {results.map((hostel) => (
                <HostelCard
                  key={hostel.id}
                  hostel={hostel}
                  onViewDetails={onViewHostel}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
};

export default SearchScreen;