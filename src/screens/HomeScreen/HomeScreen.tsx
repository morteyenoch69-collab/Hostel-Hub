import React, { useState } from 'react';
import './HomeScreen.css';
import HostelCard from '@components/HostelCard/HostelCard';
import BottomNav from '@components/Navigation/BottomNav';
import Button from '@components/Button/Button';
import Input from '@components/Input/Input';
import { Hostel } from '@types/index';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
  onViewHostel: (hostelId: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate, onViewHostel }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const featuredHostels: Hostel[] = [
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
        { id: '2', name: 'Female', capacity: 4, availableRooms: 2, totalRooms: 8, price: 2500 },
      ],
      owner: { id: '1', name: 'John Owner', email: 'john@example.com', phone: '0123456789' },
      verified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Comfort Zone Hostel',
      address: 'Adidome, Ho',
      location: { latitude: 6.1456, longitude: -0.4876 },
      images: ['https://via.placeholder.com/300x200?text=Comfort+Zone'],
      rating: 4.5,
      reviewCount: 189,
      pricePerSemester: 2200,
      pricePerYear: 4000,
      facilities: ['WiFi', 'Water', 'Parking'],
      roomTypes: [
        { id: '1', name: 'Mixed', capacity: 6, availableRooms: 5, totalRooms: 12, price: 2200 },
      ],
      owner: { id: '2', name: 'Jane Hostel', email: 'jane@example.com', phone: '0234567890' },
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
    <div className="home-screen">
      <div className="home-screen__content">
        {/* Header */}
        <div className="home-screen__header">
          <h1 className="home-screen__title">🏠 HoHostel</h1>
          <p className="home-screen__subtitle">Find Your Perfect Place to Stay</p>
        </div>

        {/* Search Bar */}
        <div className="home-screen__search">
          <Input
            type="text"
            placeholder="Search hostels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon="🔍"
          />
        </div>

        {/* Quick Filters */}
        <div className="home-screen__quick-filters">
          <Button variant="secondary" size="sm">Filter</Button>
          <Button variant="outline" size="sm">Sort</Button>
          <Button variant="outline" size="sm">Map</Button>
        </div>

        {/* Featured Section */}
        <div className="home-screen__section">
          <h2 className="home-screen__section-title">Featured Hostels</h2>
          <div className="home-screen__hostel-grid">
            {featuredHostels.map((hostel) => (
              <HostelCard
                key={hostel.id}
                hostel={hostel}
                onViewDetails={onViewHostel}
              />
            ))}
          </div>
        </div>

        {/* Popular Section */}
        <div className="home-screen__section">
          <div className="home-screen__section-header">
            <h2 className="home-screen__section-title">Popular Nearby</h2>
            <button className="home-screen__see-all">See All →</button>
          </div>
          <div className="home-screen__hostel-grid">
            {featuredHostels.map((hostel) => (
              <HostelCard
                key={hostel.id}
                hostel={hostel}
                onViewDetails={onViewHostel}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
};

export default HomeScreen;