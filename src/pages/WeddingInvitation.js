import React, { useEffect, useMemo, useState } from 'react';
import './WeddingInvitation.css';

const weddingDate = new Date('2027-09-11T15:30:00');
const rsvpScriptUrl = process.env.REACT_APP_RSVP_SCRIPT_URL;
const rsvpNamesStorageKey = 'wedding-rsvp-names';
const ceremonyMapUrl =
  'https://www.google.com/maps?q=Sta.%20Rita%20de%20Cascia%20Parish%20(Diocese%20of%20Cubao)&z=15&output=embed';
const ceremonyDirectionsUrl =
  'https://www.google.com/maps/search/?api=1&query=Sta.%20Rita%20de%20Cascia%20Parish%20(Diocese%20of%20Cubao)';
const receptionMapUrl =
  'https://www.google.com/maps?q=Stalla%20Suites%20Events%20Place&z=15&output=embed';
const receptionDirectionsUrl =
  'https://www.google.com/maps/search/?api=1&query=Stalla%20Suites%20Events%20Place';
const ceremonyWazeUrl =
  'https://waze.com/ul?q=Sta.%20Rita%20de%20Cascia%20Parish%20(Diocese%20of%20Cubao)&navigate=yes';
const receptionWazeUrl =
  'https://waze.com/ul?q=Stalla%20Suites%20Events%20Place&navigate=yes';
const attireColors = [
  { name: 'Dusty Rose', value: '#C58F93' },
  { name: 'Mauve', value: '#A9818D' },
  { name: 'Terracotta', value: '#B97763' },
  { name: 'Rose Gold', value: '#B77C7D' },
  { name: 'Plum', value: '#785861' },
];

function CoupleBearAnimation() {
  return (
    <div className="couple-bears" aria-label="Two animated bears holding hands" role="img">
      <svg viewBox="0 0 360 210" aria-hidden="true">
        <g className="bear bear-left">
          <circle cx="112" cy="42" r="24" fill="#a66f4f" />
          <circle cx="65" cy="42" r="24" fill="#a66f4f" />
          <circle cx="88" cy="88" r="58" fill="#a66f4f" />
          <circle cx="88" cy="74" r="40" fill="#b98160" />
          <circle cx="112" cy="42" r="12" fill="#d2a58b" />
          <circle cx="65" cy="42" r="12" fill="#d2a58b" />
          <circle cx="74" cy="72" r="4" fill="#49343a" />
          <circle cx="102" cy="72" r="4" fill="#49343a" />
          <ellipse cx="88" cy="89" rx="14" ry="10" fill="#ead0c1" />
          <circle cx="88" cy="84" r="5" fill="#49343a" />
          <path d="M80 96 Q88 103 96 96" fill="none" stroke="#49343a" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="88" cy="157" rx="51" ry="43" fill="#a66f4f" />
          <ellipse cx="88" cy="158" rx="29" ry="31" fill="#d2a58b" />
          <path d="M120 139 Q150 130 157 153" fill="none" stroke="#a66f4f" strokeWidth="18" strokeLinecap="round" />
        </g>
        <g className="bear bear-right">
          <circle cx="296" cy="42" r="24" fill="#8d5f45" />
          <circle cx="249" cy="42" r="24" fill="#8d5f45" />
          <circle cx="272" cy="88" r="58" fill="#8d5f45" />
          <circle cx="272" cy="74" r="40" fill="#ad7958" />
          <circle cx="296" cy="42" r="12" fill="#cf9d80" />
          <circle cx="249" cy="42" r="12" fill="#cf9d80" />
          <circle cx="258" cy="72" r="4" fill="#49343a" />
          <circle cx="286" cy="72" r="4" fill="#49343a" />
          <ellipse cx="272" cy="89" rx="14" ry="10" fill="#e5c3b1" />
          <circle cx="272" cy="84" r="5" fill="#49343a" />
          <path d="M264 96 Q272 103 280 96" fill="none" stroke="#49343a" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="272" cy="157" rx="51" ry="43" fill="#8d5f45" />
          <ellipse cx="272" cy="158" rx="29" ry="31" fill="#cf9d80" />
          <path d="M240 139 Q210 130 203 153" fill="none" stroke="#8d5f45" strokeWidth="18" strokeLinecap="round" />
        </g>
        <path className="joined-hands" d="M157 153 Q180 163 203 153" fill="none" stroke="#d2a58b" strokeWidth="14" strokeLinecap="round" />
        <g className="floating-hearts" fill="#b77c7d">
          <path d="M180 26 C180 12 198 12 198 26 C198 40 180 48 180 48 C180 48 162 40 162 26 C162 12 180 12 180 26 Z" />
          <path d="M218 58 C218 49 230 49 230 58 C230 67 218 73 218 73 C218 73 206 67 206 58 C206 49 218 49 218 58 Z" />
        </g>
      </svg>
    </div>
  );
}

const slideshowPhotos = [
  {
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=88',
    alt: 'A couple embracing in a garden',
  },
  {
    url: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1800&q=88',
    alt: 'A newlywed couple walking together',
  },
  {
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=88',
    alt: 'A wedding couple celebrating outdoors',
  },
  {
    url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=88',
    alt: 'Wedding guests celebrating together',
  },
];

function WeddingInvitation() {
  const [attendance, setAttendance] = useState('');
  const [guestName, setGuestName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [timeLeft, setTimeLeft] = useState({});
  const [currentPhoto, setCurrentPhoto] = useState(0);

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

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentPhoto((photo) => (photo + 1) % slideshowPhotos.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(
      '.story-section > *, .details-heading, .countdown-item, .detail-card, .location-map, .attire-section > *, .rsvp-panel > *, .rsvp-image, footer > *'
    );
    const revealElements = Array.from(elements);

    revealElements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
    });

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px' }
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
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
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRsvp = async (event) => {
    event.preventDefault();
    if (!guestName.trim() || !attendance || submitting) return;
    const normalizedName = guestName.trim().replace(/\s+/g, ' ').toLowerCase();
    let savedNames = [];

    try {
      savedNames = JSON.parse(localStorage.getItem(rsvpNamesStorageKey) || '[]');
    } catch {
      savedNames = [];
    }

    if (savedNames.includes(normalizedName) && normalizedName !== submittedName) {
      setSubmitError('This name has already been submitted. Please update the existing response instead.');
      return;
    }

    if (!rsvpScriptUrl) {
      setSubmitError('The RSVP form is not connected yet. Please try again later.');
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      const body = new URLSearchParams({
        name: guestName.trim(),
        contactNumber: contactNumber.trim(),
        attendance,
      });
      await fetch(rsvpScriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString(),
      });
      try {
        localStorage.setItem(
          rsvpNamesStorageKey,
          JSON.stringify([...new Set([...savedNames, normalizedName])])
        );
      } catch {
        // The RSVP can still be submitted when browser storage is unavailable.
      }
      setSubmittedName(normalizedName);
      setSubmitted(true);
    } catch (error) {
      setSubmitError('We could not send your RSVP. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="invitation">
      <section className="hero" id="home">
        <div className="hero-photo">
          {slideshowPhotos.map((photo, index) => (
            <div
              className={`hero-slide${index === currentPhoto ? ' active' : ''}`}
              key={photo.url}
              style={{ backgroundImage: `url("${photo.url}")` }}
              role="img"
              aria-label={photo.alt}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="slideshow-dots" aria-label="Choose a wedding photo">
          {slideshowPhotos.map((photo, index) => (
            <button
              key={photo.url}
              className={index === currentPhoto ? 'active' : ''}
              onClick={() => setCurrentPhoto(index)}
              aria-label={`Show photo ${index + 1}: ${photo.alt}`}
              aria-current={index === currentPhoto ? 'true' : undefined}
            />
          ))}
        </div>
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
        <CoupleBearAnimation />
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
            <p>Sta. Rita de Cascia Parish<br />Diocese of Cubao</p>
            {/* <p className="detail-address">1840 Willow Lane<br />Hudson, New York</p> */}
          </article>
          <article className="detail-card featured">
            <span className="detail-number">02</span>
            <div className="detail-icon" aria-hidden="true">✦</div>
            <h3>Reception</h3>
            <p className="detail-time">5:00 PM</p>
            <p>Stalla Suites Events Place</p>
            {/* <p className="detail-address">Black tie optional<br />Garden formal</p> */}
          </article>
        </div>

        <div className="location-maps" aria-label="Wedding location maps">
          <article className="location-map">
            <div className="location-map-heading">
              <div>
                <p className="section-kicker">Church</p>
                <h3>Sta. Rita de Cascia Parish (Diocese of Cubao)</h3>
              </div>
              <div className="location-links">
                <a href={ceremonyDirectionsUrl} target="_blank" rel="noreferrer">
                  Google Maps
                </a>
                <a href={ceremonyWazeUrl} target="_blank" rel="noreferrer">
                  Waze
                </a>
              </div>
            </div>
            <iframe
              title="Map of Sta. Rita de Cascia Parish, Diocese of Cubao"
              src={ceremonyMapUrl}
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </article>

          <article className="location-map">
            <div className="location-map-heading">
              <div>
                <p className="section-kicker">Reception</p>
                <h3>Stalla Suites Events Place</h3>
              </div>
              <div className="location-links">
                <a href={receptionDirectionsUrl} target="_blank" rel="noreferrer">
                  Google Maps
                </a>
                <a href={receptionWazeUrl} target="_blank" rel="noreferrer">
                  Waze
                </a>
              </div>
            </div>
            <iframe
              title="Map of Stalla Suites Events Place"
              src={receptionMapUrl}
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </article>
        </div>
      </section>

      <section className="attire-section" aria-labelledby="attire-title">
        <p className="section-kicker">Garden Formal</p>
        <h2 id="attire-title">What to Wear</h2>
        <p className="attire-intro">
          Celebrate with us in warm, romantic tones inspired by our day.
        </p>
        <div className="attire-palette" aria-label="Suggested guest attire colors">
          {attireColors.map((color) => (
            <div className="attire-swatch" key={color.name}>
              <span
                className="swatch-color"
                style={{ backgroundColor: color.value }}
                role="img"
                aria-label={`${color.name} color swatch`}
              />
              <span className="swatch-name">{color.name}</span>
            </div>
          ))}
        </div>
        <p className="attire-note">Kindly leave white and ivory for the couple.</p>
      </section>

      <section className="rsvp-section" id="rsvp">
        <div className="rsvp-image" role="img" aria-label="Wedding tables set beneath an evening sky" />
        <div className="rsvp-panel">
          <p className="section-kicker">Kindly Respond</p>
          <h2>Will you join us?</h2>
          {submitted ? (
            <div className="rsvp-success" role="status">
              <span>♥</span>
              <h3>Thank you for your response.</h3>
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
              <label>
                Contact number (optional)
                <input
                  type="tel"
                  autoComplete="tel"
                  value={contactNumber}
                  onChange={(event) => setContactNumber(event.target.value)}
                  placeholder="Include country code if possible"
                  maxLength={30}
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
              {submitError && <p className="rsvp-error" role="alert">{submitError}</p>}
              <button className="rsvp-button" type="submit" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send Response'}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer>
        <p>R <span>&amp;</span> B</p>
        <span>11 · 09 · 2027</span>
      </footer>
    </main>
  );
}

export default WeddingInvitation;
