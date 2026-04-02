import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Map, Navigation, Clock, BatteryCharging } from 'lucide-react';

// Mock data
const spots = [
  { id: 1, name: 'Downtown Center A', distance: '1.2km', type: 'Indoor', price: '$5/hr', status: 'available', ev: false },
  { id: 2, name: 'Tech Park B', distance: '2.5km', type: 'Outdoor', price: '$3/hr', status: 'occupied', ev: true },
  { id: 3, name: 'City Mall Garage', distance: '0.8km', type: 'Covered', price: '$4/hr', status: 'available', ev: true },
  { id: 4, name: 'Airport Long Term', distance: '12km', type: 'Outdoor', price: '$15/day', status: 'reserved', ev: false },
  { id: 5, name: 'Central Station', distance: '3.1km', type: 'Indoor', price: '$6/hr', status: 'available', ev: true },
  { id: 6, name: 'Westside Market', distance: '1.5km', type: 'Street', price: '$2/hr', status: 'occupied', ev: false },
];

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  
  const filteredSpots = spots.filter(spot => {
    const matchSearch = spot.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchFilter = filterType === 'All' || 
                        (filterType === 'EV' && spot.ev) || 
                        (filterType === 'Available' && spot.status === 'available');
    return matchSearch && matchFilter;
  });

  return (
    <div className="section" style={{ paddingTop: '8rem', minHeight: '80vh' }}>
      <div className="container">
        
        <div className="flex justify-between items-center mb-8" style={{ flexWrap: 'wrap', gap: '1rem' }}>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--text-primary)' }}>Find <span className="text-gradient">Parking</span></h1>
          
          <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', width: '300px' }}>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Search locations..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
              <Search size={20} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            </div>
            
            <select 
              className="input-field" 
              style={{ width: 'auto', appearance: 'none', paddingRight: '2rem' }}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Spots</option>
              <option value="Available">Available Only</option>
              <option value="EV">EV Charging</option>
            </select>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* Left Panel: Spots List */}
          <div className="lg:col-span-2" style={{ display: 'grid', gap: '1.5rem' }}>
            {filteredSpots.length > 0 ? (
              filteredSpots.map((spot, i) => (
                <motion.div 
                  key={spot.id} 
                  className="card flex" 
                  style={{ gap: '1.5rem', alignItems: 'center', padding: '1.5rem', flexWrap: 'wrap' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '0.5rem' }}>
                    <div className="flex justify-between items-center">
                      <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{spot.name}</h3>
                      <span className={`badge status-${spot.status}`}>
                        {spot.status.charAt(0).toUpperCase() + spot.status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-2" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flexWrap: 'wrap' }}>
                      <span className="flex items-center gap-1"><MapPin size={16} /> {spot.distance}</span>
                      <span className="flex items-center gap-1"><Map size={16} /> {spot.type}</span>
                      {spot.ev && <span className="flex items-center gap-1" style={{ color: 'var(--success)' }}><BatteryCharging size={16} /> EV Charging</span>}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4" style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '1.5rem' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-primary)' }}>{spot.price}</div>
                    </div>
                    <button className="btn btn-primary" disabled={spot.status !== 'available'} style={{ padding: '0.5rem 1rem' }}>
                      Reserve
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="card text-center" style={{ padding: '4rem 2rem' }}>
                <Search size={48} color="var(--text-secondary)" style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>No spots found</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your filters or search terms.</p>
              </div>
            )}
          </div>

          {/* Right Panel: Mock Map */}
          <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '600px', position: 'sticky', top: '100px' }}>
            <div style={{ backgroundColor: 'var(--bg-secondary)', flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'url("https://www.transparenttextures.com/patterns/cubes.png")', opacity: 0.1 }}></div>
              <div style={{ textAlign: 'center', zIndex: 10 }}>
                <Navigation size={48} color="var(--accent-primary)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>Interactive Map View</h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '200px', margin: '0 auto' }}>Select a spot from the list to view on map.</p>
              </div>
              
              {/* Mock Map Markers for visual */}
              <div style={{ position: 'absolute', top: '30%', left: '40%', width: '1.5rem', height: '1.5rem', backgroundColor: 'var(--success)', borderRadius: '50%', boxShadow: '0 0 0 4px rgba(16,185,129,0.2)', border: '2px solid white' }}></div>
              <div style={{ position: 'absolute', top: '60%', left: '70%', width: '1.5rem', height: '1.5rem', backgroundColor: 'var(--danger)', borderRadius: '50%', border: '2px solid white' }}></div>
              <div style={{ position: 'absolute', top: '20%', left: '80%', width: '1.5rem', height: '1.5rem', backgroundColor: 'var(--success)', borderRadius: '50%', border: '2px solid white' }}></div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
