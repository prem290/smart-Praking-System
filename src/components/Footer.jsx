import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, CarFront, Globe, MessageSquare, Video, Hash } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--bg-secondary)', padding: '4rem 0 2rem', marginTop: '4rem', borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <CarFront size={32} color="var(--accent-primary)" />
              <span style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Outfit, sans-serif' }}>
                Smart<span className="text-gradient">Park</span>
              </span>
            </Link>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Revolutionizing urban mobility with intelligent parking solutions. Find, reserve, and manage your spots seamlessly.
            </p>
            <div className="flex gap-2">
              <a href="#" style={{ padding: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', color: 'var(--accent-primary)' }}><Globe size={20} /></a>
              <a href="#" style={{ padding: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', color: 'var(--accent-primary)' }}><Hash size={20} /></a>
              <a href="#" style={{ padding: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', color: 'var(--accent-primary)' }}><Video size={20} /></a>
              <a href="#" style={{ padding: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', color: 'var(--accent-primary)' }}><MessageSquare size={20} /></a>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Quick Links</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/" style={{ color: 'var(--text-secondary)' }}>Home</Link></li>
              <li><Link to="/about" style={{ color: 'var(--text-secondary)' }}>About Us</Link></li>
              <li><Link to="/services" style={{ color: 'var(--text-secondary)' }}>Services</Link></li>
              <li><Link to="/dashboard" style={{ color: 'var(--text-secondary)' }}>Find Parking</Link></li>
              <li><Link to="/contact" style={{ color: 'var(--text-secondary)' }}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Services</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li style={{ color: 'var(--text-secondary)' }}>Real-time Booking</li>
              <li style={{ color: 'var(--text-secondary)' }}>EV Charging Stations</li>
              <li style={{ color: 'var(--text-secondary)' }}>Valet Parking</li>
              <li style={{ color: 'var(--text-secondary)' }}>Monthly Subscriptions</li>
              <li style={{ color: 'var(--text-secondary)' }}>Corporate Solutions</li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Contact Us</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <MapPin size={20} color="var(--accent-primary)" />
                <span>123 Innovation Drive, Tech City, TC 10010</span>
              </li>
              <li className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <Phone size={20} color="var(--accent-primary)" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <Mail size={20} color="var(--accent-primary)" />
                <span>support@smartpark.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--border-color)', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <p>&copy; {new Date().getFullYear()} SmartPark. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
