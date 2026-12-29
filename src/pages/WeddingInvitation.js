import React, { useEffect, useMemo, useState } from 'react';
import './WeddingInvitation.css';

const weddingDate = new Date('2027-06-14T15:30:00');

function WeddingInvitation() {
  const [activeSection, setActiveSection] = useState('home');
  const [attendance, setAttendance] = useState('');
  const [guestName, setGuestName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const updateCountdown = () => {
      const distance = Math.max(weddingDate.getTime() - Date.now(), 0);
      setTimeLeft({
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance / 3600000) % 24),
        minutes: Math.floor((distance / 60000) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdown = useMemo(
    () => [
      ['days', 'Days'],
      ['hours', 'Hours'],
      ['minutes', 'Minutes'],
      ['seconds', 'Seconds'],
    ],
    []
  );

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRsvp = (event) => {
    event.preventDefault();
    if (!guestName.trim() || !attendance) return;
    setSubmitted(true);
  };

  return (
    <main className="invitation">
      <nav className="invitation-nav" aria-label="Invitation sections">
        <button className="nav-monogram" onClick={() => scrollToSection('home')} aria-label="Back to top">
          A <span>&amp;</span> J
        </button>
        <div className="nav-links">
          {[
            ['story', 'Our Story'],
            ['details', 'Details'],
            ['rsvp', 'RSVP'],
          ].map(([id, label]) => (
            <button
              key={id}
              className={activeSection === id ? 'active' : ''}
              onClick={() => scrollToSection(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-photo" role="img" aria-label="A couple embracing in a garden" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Together with their families</p>
          <h1><span>Remelyn</span><em>&amp;</em><span>Bryan</span></h1>
          <div className="hero-rule"><i /><span>invite you to celebrate</span><i /></div>
          <p className="hero-date">Saturday, September 11, 2027</p>
        </div>
        <button className="scroll-cue" onClick={() => scrollToSection('story')} aria-label="Scroll to our story">
          <span>Discover</span>
          <i />
        </button>
      </section>

      <section className="story-section" id="story">
        <div className="botanical botanical-left" aria-hidden="true" />
        <div className="botanical botanical-right" aria-hidden="true" />
        <p className="section-kicker">Our Story</p>
        <h2>It started with a hello</h2>
        <div className="story-copy">
          <p>
            Some moments feel ordinary until you realize they changed everything.
            A rainy afternoon, a shared umbrella, and one simple conversation became
            the beginning of our favorite adventure.
          </p>
          <p>
            Now we cannot wait to begin our next chapter, surrounded by the people
            who have loved and encouraged us along the way.
          </p>
        </div>
        <button className="text-link" onClick={() => scrollToSection('details')}>
          Celebrate with us <span>→</span>
        </button>
      </section>

      <section className="details-section" id="details">
        <div className="details-heading">
          <p className="section-kicker">The Celebration</p>
          <h2>When &amp; Where</h2>
        </div>

        <div className="countdown" aria-label="Countdown to the wedding">
          {countdown.map(([key, label]) => (
            <div className="countdown-item" key={key}>
              <strong>{String(timeLeft[key] || 0).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="details-grid">
          <article className="detail-card">
            <span className="detail-number">01</span>
            <div className="detail-icon" aria-hidden="true">◷</div>
            <h3>Ceremony</h3>
            <p className="detail-time">3:30 PM</p>
            <p>The Glass Garden<br />Lakeview Estate</p>
            <p className="detail-address">1840 Willow Lane<br />Hudson, New York</p>
          </article>
          <article className="detail-card featured">
            <span className="detail-number">02</span>
            <div className="detail-icon" aria-hidden="true">✦</div>
            <h3>Reception</h3>
            <p className="detail-time">5:00 PM</p>
            <p>Dinner &amp; Dancing<br />The Orangery</p>
            <p className="detail-address">Black tie optional<br />Garden formal</p>
          </article>
        </div>
      </section>

      <section className="rsvp-section" id="rsvp">
        <div className="rsvp-image" role="img" aria-label="Wedding tables set beneath an evening sky" />
        <div className="rsvp-panel">
          <p className="section-kicker">Kindly Respond</p>
          <h2>Will you join us?</h2>
          {submitted ? (
            <div className="rsvp-success" role="status">
              <span>♥</span>
              <h3>Thank you, {guestName}.</h3>
              <p>
                {attendance === 'yes'
                  ? 'We cannot wait to celebrate with you!'
                  : 'You will be dearly missed.'}
              </p>
              <button onClick={() => setSubmitted(false)}>Update response</button>
            </div>
          ) : (
            <form onSubmit={handleRsvp}>
              <label>
                Your name
                <input
                  type="text"
                  value={guestName}
                  onChange={(event) => setGuestName(event.target.value)}
                  placeholder="Full name"
                  required
                />
              </label>
              <fieldset>
                <legend>Will you be attending?</legend>
                <label className="choice">
                  <input
                    type="radio"
                    name="attendance"
                    value="yes"
                    checked={attendance === 'yes'}
                    onChange={(event) => setAttendance(event.target.value)}
                  />
                  <span>Joyfully accept</span>
                </label>
                <label className="choice">
                  <input
                    type="radio"
                    name="attendance"
                    value="no"
                    checked={attendance === 'no'}
                    onChange={(event) => setAttendance(event.target.value)}
                  />
                  <span>Regretfully decline</span>
                </label>
              </fieldset>
              <button className="rsvp-button" type="submit">Send Response</button>
            </form>
          )}
        </div>
      </section>

      <footer>
        <p>A &amp; J</p>
        <span>14 · 06 · 2027</span>
      </footer>
    </main>
  );
}

export default WeddingInvitation;
