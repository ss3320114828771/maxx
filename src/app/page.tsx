// app/page.tsx - MAIN HOSPITAL HOMEPAGE
'use client'

import { useState, useEffect } from 'react'

export default function HomePage() {
  const [currentTime, setCurrentTime] = useState('')

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      {/* ===== NAVIGATION BAR ===== */}
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        padding: '15px 20px',
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="gradient-text" style={{ fontSize: '28px', margin: 0 }}>
            Max Hospital
          </h1>
          
          {/* Desktop Menu */}
          <div style={{ display: 'flex', gap: '15px' }}>
            {['Home', 'Services', 'Doctors', 'Gallery', 'Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  padding: '10px 20px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)'
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {item}
              </a>
            ))}
          </div>
          
          {/* Live Time */}
          <div style={{ color: '#667eea', fontWeight: 'bold' }}>
            {currentTime}
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section id="home" className="gradient-1" style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '50px 20px'
      }}>
        <div className="rotate-3d" style={{ maxWidth: '900px' }}>
          <h1 style={{
            fontSize: 'clamp(40px, 8vw, 80px)',
            color: 'white',
            marginBottom: '20px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            Welcome to Max Hospital
          </h1>
          <p style={{
            fontSize: 'clamp(18px, 4vw, 24px)',
            color: 'white',
            marginBottom: '40px',
            opacity: 0.9
          }}>
            Where Compassion Meets Excellence in Healthcare
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="shine-button">Our Services</button>
            <button className="shine-button">Emergency Care</button>
            <button className="shine-button">Book Appointment</button>
          </div>
        </div>
      </section>

      {/* ===== STATISTICS SECTION ===== */}
      <section style={{ padding: '80px 20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container">
          <div className="grid-4">
            {[
              { number: '25+', label: 'Years of Excellence', icon: '🏆' },
              { number: '100+', label: 'Expert Doctors', icon: '👨‍⚕️' },
              { number: '50K+', label: 'Happy Patients', icon: '❤️' },
              { number: '24/7', label: 'Emergency Care', icon: '🚑' }
            ].map((stat, index) => (
              <div
                key={index}
                className="gradient-card float-animation"
                style={{ textAlign: 'center' }}
              >
                <div style={{ fontSize: '50px', marginBottom: '15px' }}>{stat.icon}</div>
                <h2 style={{ fontSize: '40px', margin: '10px 0' }}>{stat.number}</h2>
                <p style={{ fontSize: '18px', opacity: 0.9 }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY SECTION WITH 6 IMAGES ===== */}
      <section id="gallery" style={{ padding: '80px 20px', background: 'white' }}>
        <div className="container">
          <h2 className="gradient-text" style={{ fontSize: '48px', textAlign: 'center', marginBottom: '50px' }}>
            Our Healthcare Gallery
          </h2>
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map(num => (
              <div key={num} className="glass-card" style={{ padding: '10px' }}>
                <img
                  src={`/n${num}.jpeg`}
                  alt={`Healthcare ${num}`}
                  className="gallery-image"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Hospital+Image'
                  }}
                />
                <p style={{ textAlign: 'center', marginTop: '10px', fontWeight: 'bold' }}>
                  State-of-the-art Facility
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section id="services" style={{ padding: '80px 20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container">
          <h2 style={{ fontSize: '48px', textAlign: 'center', marginBottom: '50px', color: 'white' }}>
            Our Specialized Services
          </h2>
          <div className="grid-3">
            {[
              { title: 'Cardiology', icon: '❤️', desc: 'Advanced heart care with modern technology' },
              { title: 'Neurology', icon: '🧠', desc: 'Expert brain and nervous system treatment' },
              { title: 'Pediatrics', icon: '👶', desc: 'Comprehensive care for children' },
              { title: 'Orthopedics', icon: '🦴', desc: 'Bone and joint specialist care' },
              { title: 'Oncology', icon: '🎗️', desc: 'Advanced cancer treatment' },
              { title: 'Emergency', icon: '🚑', desc: '24/7 emergency medical services' }
            ].map((service, index) => (
              <div
                key={index}
                className="gradient-card pulse-animation"
                style={{ textAlign: 'center' }}
              >
                <div style={{ fontSize: '60px', marginBottom: '20px' }}>{service.icon}</div>
                <h3 style={{ fontSize: '28px', marginBottom: '15px' }}>{service.title}</h3>
                <p style={{ fontSize: '16px', opacity: 0.9 }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HEALTH IMPORTANCE SECTION ===== */}
      <section style={{ padding: '80px 20px', background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)' }}>
        <div className="container">
          <div className="glass-card" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '42px', marginBottom: '30px', textAlign: 'center', color: 'white' }}>
              The Importance of Health
            </h2>
            <p style={{
              fontSize: '20px',
              lineHeight: '1.8',
              color: 'white',
              textAlign: 'center',
              marginBottom: '30px'
            }}>
              Health is the greatest wealth one can possess. At Max Hospital, we believe that good health 
              is not just the absence of disease, but a state of complete physical, mental, and social well-being. 
              Regular check-ups, a balanced lifestyle, and preventive care are essential for maintaining optimal health.
            </p>
            <p style={{
              fontSize: '20px',
              lineHeight: '1.8',
              color: 'white',
              textAlign: 'center',
              fontStyle: 'italic'
            }}>
              "Your health is your most valuable asset. Invest in it wisely with Max Hospital."
            </p>
          </div>
        </div>
      </section>

      {/* ===== DOCTORS SECTION ===== */}
      <section id="doctors" style={{ padding: '80px 20px', background: 'white' }}>
        <div className="container">
          <h2 className="gradient-text" style={{ fontSize: '48px', textAlign: 'center', marginBottom: '50px' }}>
            Our Expert Doctors
          </h2>
          <div className="grid-3">
            {[
              { name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', experience: '15 years' },
              { name: 'Dr. Michael Chen', specialty: 'Neurologist', experience: '12 years' },
              { name: 'Dr. Emily Williams', specialty: 'Pediatrician', experience: '10 years' },
              { name: 'Dr. James Wilson', specialty: 'Orthopedic Surgeon', experience: '18 years' },
              { name: 'Dr. Maria Garcia', specialty: 'Oncologist', experience: '14 years' },
              { name: 'Dr. Robert Taylor', specialty: 'Emergency Medicine', experience: '16 years' }
            ].map((doctor, index) => (
              <div
                key={index}
                className="glass-card float-animation"
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: '150px',
                  height: '150px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '50px',
                  color: 'white'
                }}>
                  👨‍⚕️
                </div>
                <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>{doctor.name}</h3>
                <p style={{ fontSize: '18px', color: '#667eea', marginBottom: '5px' }}>{doctor.specialty}</p>
                <p style={{ fontSize: '14px', color: '#666' }}>{doctor.experience} experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION - HAFIZ SAJID SYED INFO ===== */}
      <section id="contact" style={{ padding: '80px 20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container">
          <div className="glass-card" style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '42px', marginBottom: '30px', color: 'white' }}>
              Contact Information
            </h2>
            
            <div style={{ marginBottom: '30px' }}>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'white',
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px'
              }}>
                👤
              </div>
              <h3 style={{ fontSize: '28px', color: 'white', marginBottom: '10px' }}>
                Hospital Administrator
              </h3>
              <p style={{ fontSize: '24px', color: 'white', fontWeight: 'bold', marginBottom: '5px' }}>
                Hafiz Sajid Syed
              </p>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '30px',
              borderRadius: '15px'
            }}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '30px', marginBottom: '10px' }}>📧</div>
                <p style={{ fontSize: '20px', color: 'white' }}>
                  <strong>Email:</strong> sajidsyed@gmail.com
                </p>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '30px', marginBottom: '10px' }}>📍</div>
                <p style={{ fontSize: '18px', color: 'white' }}>
                  123 Healthcare Avenue, Medical District
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <div style={{ fontSize: '30px', marginBottom: '10px' }}>🚑</div>
                  <p style={{ fontSize: '16px', color: 'white' }}>
                    <strong>Emergency:</strong><br />
                    +1 (555) 123-4567
                  </p>
                </div>
                <div>
                  <div style={{ fontSize: '30px', marginBottom: '10px' }}>📅</div>
                  <p style={{ fontSize: '16px', color: 'white' }}>
                    <strong>Appointment:</strong><br />
                    +1 (555) 765-4321
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '30px' }}>
              <p style={{ fontSize: '18px', color: 'white', fontStyle: 'italic' }}>
                Open 24/7 - Always Here for Your Health
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 20px 20px',
        textAlign: 'center'
      }}>
        <div className="container">
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ fontSize: '28px', marginBottom: '10px' }}>Max Hospital & Health Centre</h3>
            <p style={{ fontSize: '16px', opacity: 0.9 }}>Providing Excellence in Healthcare Since 1999</p>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            flexWrap: 'wrap',
            marginBottom: '30px'
          }}>
            <span>🏥 About Us</span>
            <span>📋 Services</span>
            <span>👨‍⚕️ Doctors</span>
            <span>📞 Contact</span>
            <span>🚑 Emergency</span>
          </div>

          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.2)',
            paddingTop: '20px',
            fontSize: '14px',
            opacity: 0.8
          }}>
            <p>© 2024 Max Hospital & Health Centre. All rights reserved.</p>
            <p style={{ marginTop: '10px' }}>
              Designed with ❤️ for Better Healthcare
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}