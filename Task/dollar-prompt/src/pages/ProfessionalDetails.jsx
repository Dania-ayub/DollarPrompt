import React, { useState } from 'react';
import Header from '../components/Header';
import Stepper from '../components/Stepper';
import Button from '../components/Button';

const expertiseOptions = [
  'Machine Learning',
  'Natural Language Processing',
  'Computer Vision',
  'Generative AI',
  'AI Ethics & Safety',
  'Network Security',
  'Application Security',
  'Cloud Security',
  'Penetration Testing',
  'Threat Intelligence',
];

const availabilityOptions = [
  'Full-time (40+ hrs/week)',
  'Part-time (20-40 hrs/week)',
  'Project-based (flexible)',
];

export default function ProfessionalDetails({ savedDetails, onBack, onSubmit }) {
  const [profileTitle, setProfileTitle] = useState(savedDetails?.profileTitle || '');
  const [summary, setSummary] = useState(savedDetails?.summary || '');
  const [selectedExpertise, setSelectedExpertise] = useState(savedDetails?.expertise || []);
  const [technicalSkill, setTechnicalSkill] = useState(savedDetails?.technicalSkill || '');
  const [availability, setAvailability] = useState(savedDetails?.availability || []);
  const [experience, setExperience] = useState(savedDetails?.experience || '');
  const [certifications, setCertifications] = useState(savedDetails?.certifications || '');
  const [portfolio, setPortfolio] = useState(savedDetails?.portfolio || '');
  const [linkedin, setLinkedin] = useState(savedDetails?.linkedin || '');
  const [github, setGithub] = useState(savedDetails?.github || '');

  const toggleExpertise = (area) => {
    setSelectedExpertise((current) =>
      current.includes(area)
        ? current.filter((item) => item !== area)
        : current.length >= 5
          ? current
        : [...current, area]
    );
  };

  const toggleAvailability = (option) => {
    setAvailability((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option]
    );
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit({
        profileTitle,
        summary,
        expertise: selectedExpertise,
        technicalSkills: technicalSkill ? [technicalSkill] : [],
        technicalSkill,
        availability,
        experience,
        certifications,
        portfolio,
        linkedin,
        github,
      });
    }
  };

  return (
    <div className="pro-page">
      <Header showHelp />
      <div className="pro-accent-line" />

      <main className="pro-shell">
        <section className="pro-heading-section">
          <h1 className="pro-page-title">Professional details</h1>
          <p className="pro-page-subtitle">
            Help us understand your expertise so we can match you with relevant
            projects.
          </p>
        </section>

        <div className="pro-main">
          <aside className="pro-stepper-col">
            <Stepper currentStep={2} />
          </aside>

          <form className="pro-card" onSubmit={(event) => event.preventDefault()}>
            <div className="pro-field">
              <label className="pro-label" htmlFor="profile-title">
                Profile title
              </label>
              <input
                id="profile-title"
                className="pro-input"
                type="text"
                placeholder="Senior ML Engineer, Cyber security consultant"
                value={profileTitle}
                onChange={(event) => setProfileTitle(event.target.value)}
              />
              <p className="pro-helper">This will be visible to the client</p>
            </div>

            <div className="pro-field">
              <label className="pro-label" htmlFor="summary">
                Summary
              </label>
              <textarea
                id="summary"
                className="pro-textarea pro-summary"
                placeholder="Describe your background, key areas of achievement and area of expertise"
                value={summary}
                onChange={(event) => setSummary(event.target.value)}
              />
            </div>

            <div className="pro-field">
              <div className="pro-label-row">
                <label className="pro-label">Area of expertise</label>
                <span className="pro-count">{selectedExpertise.length}/5</span>
              </div>
              <p className="pro-helper">Select at least apply (minimum 1)</p>
              <div className="pro-chip-grid" aria-label="Area of expertise">
                {expertiseOptions.map((area) => {
                  const isSelected = selectedExpertise.includes(area);
                  return (
                    <button
                      type="button"
                      key={area}
                      className={`pro-chip ${isSelected ? 'selected' : ''}`}
                      onClick={() => toggleExpertise(area)}
                    >
                      {area}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pro-field">
              <label className="pro-label" htmlFor="technical-skills">
                Technical skills
              </label>
              <p className="pro-helper">
                Add your key technical skills, tools, and technologies
              </p>
              <select
                id="technical-skills"
                className="pro-input pro-select"
                value={technicalSkill}
                onChange={(event) => setTechnicalSkill(event.target.value)}
              >
                <option value="" disabled>
                  Threat Intelligence
                </option>
                <option value="Python">Python</option>
                <option value="TensorFlow">TensorFlow</option>
                <option value="AWS">AWS</option>
                <option value="Application Security">Application Security</option>
              </select>
            </div>

            <div className="pro-field">
              <label className="pro-label">Availability</label>
              <p className="pro-helper">
                Help clients understand your capacity, time it'll your schedule.
              </p>
              <div className="pro-check-list">
                {availabilityOptions.map((option) => (
                  <label className="pro-check-row" key={option}>
                    <input
                      type="checkbox"
                      checked={availability.includes(option)}
                      onChange={() => toggleAvailability(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pro-field">
              <label className="pro-label" htmlFor="experience">
                Years of experience
              </label>
              <select
                id="experience"
                className="pro-input pro-select"
                value={experience}
                onChange={(event) => setExperience(event.target.value)}
              >
                <option value="" disabled>
                  Select year of experience
                </option>
                <option value="1-2 years">1-2 years</option>
                <option value="3-5 years">3-5 years</option>
                <option value="6-9 years">6-9 years</option>
                <option value="10+ years">10+ years</option>
              </select>
            </div>

            <div className="pro-field">
              <label className="pro-label" htmlFor="certifications">
                Certifications(optional)
              </label>
              <textarea
                id="certifications"
                className="pro-textarea pro-certifications"
                placeholder="Example: AWS Certified Solutions Architect, CISSP, CEH"
                value={certifications}
                onChange={(event) => setCertifications(event.target.value)}
              />
            </div>

            <div className="pro-divider" />

            <div className="pro-links-group">
              <h2 className="pro-section-title">Professional links</h2>
              <div className="pro-field">
                <label className="pro-label" htmlFor="portfolio">
                  Personal portfolio or website
                </label>
                <input
                  id="portfolio"
                  className="pro-input"
                  type="url"
                  placeholder="https://yourportfolio.com"
                  value={portfolio}
                  onChange={(event) => setPortfolio(event.target.value)}
                />
              </div>
              <div className="pro-field">
                <label className="pro-label" htmlFor="linkedin">
                  Linkedin profile
                </label>
                <input
                  id="linkedin"
                  className="pro-input"
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  value={linkedin}
                  onChange={(event) => setLinkedin(event.target.value)}
                />
              </div>
              <div className="pro-field">
                <label className="pro-label" htmlFor="github">
                  Github profile
                </label>
                <input
                  id="github"
                  className="pro-input"
                  type="url"
                  placeholder="https://github.com"
                  value={github}
                  onChange={(event) => setGithub(event.target.value)}
                />
              </div>
            </div>

            <div className="pro-actions">
              <button type="button" className="pro-back-btn" onClick={onBack}>
                Back
              </button>
              <Button
                type="button"
                className="pro-submit-btn"
                onClick={handleSubmit}
              >
                Review &amp; submit profile
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
