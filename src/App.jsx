import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import MotorShowcase from './components/MotorShowcase';
import Footer from './components/Footer';
import './App.css';

function App() {

  useEffect(() => {
    document.getElementById('root').className = '';
  }, []);

  return (
    <div className="app-container">
      {/* Background handles the 3D scroll animation */}
      <MotorShowcase />

      {/* Navigation */}
      <Navbar />

      {/* Scrollable Content */}
      <main className="scroll-content">
        <section id="home" className="page-section hero-section">
          <div className="section-container text-center">
            <h1 className="main-title text-gradient">UNLEASH THE POWER</h1>
            <p className="subtitle">Precision engineering in motion. Scroll to explore.</p>
          </div>
        </section>

        <section id="services" className="page-section">
          <div className="section-container">
            <h2 className="section-title text-gradient">OUR SERVICES</h2>
            <div className="specs-grid">
              <div className="spec-card glass">
                <h3>CUSTOM BUILDS</h3>
                <p className="spec-desc">Tailor-made motor configurations designed for your specific industrial application and extreme loads.</p>
              </div>
              <div className="spec-card glass">
                <h3>MAINTENANCE</h3>
                <p className="spec-desc">24/7 proactive monitoring and scheduled maintenance to ensure absolute zero downtime.</p>
              </div>
              <div className="spec-card glass">
                <h3>RETROFITTING</h3>
                <p className="spec-desc">Upgrade and electrify your existing machinery with our state-of-the-art intelligent power components.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="page-section">
          <div className="section-container text-center">
            <h2 className="section-title text-gradient">ABOUT US</h2>
            <div className="glass padding-large border-radius-large max-width-md mx-auto">
              <p className="spec-desc mb-4">
                With over two decades of engineering excellence, MOTORS is redefining what's possible in the industrial sector. We bridge the gap between heavy-duty unyielding performance and sleek, intelligent design.
              </p>
              <p className="spec-desc">
                Our mission is to power the future of manufacturing with unmatched torque, efficiency, and steadfast reliability. We believe that industrial capabilities shouldn't compromise on beauty or form.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="page-section">
          <div className="section-container text-center">
            <h2 className="section-title text-gradient">GET IN TOUCH</h2>
            <div className="glass padding-large border-radius-large max-width-md mx-auto">
              <h3 className="mb-4 spec-desc text-primary" style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 600 }}>Ready to upgrade your infrastructure?</h3>
              <p className="spec-desc mb-4">Our dedicated team of engineers is ready to consult on your next big project.</p>
              <button className="btn btn-outline btn-large">CONTACT SALES</button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer remains at the very bottom of the scroll */}
      <Footer />
    </div>
  );
}

export default App;
