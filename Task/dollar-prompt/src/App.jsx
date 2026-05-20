import React, { useState } from 'react';
import Signup from './pages/Signup';
import Login from './pages/Login';
import PersonalDetails from './pages/PersonalDetails';
import ProfessionalDetails from './pages/ProfessionalDetails';
import ReviewApplication from './pages/ReviewApplication';
import ProfileSubmitted from './pages/ProfileSubmitted';

function App() {
  const [currentPage, setCurrentPage] = useState('signup');
  const [userProfile, setUserProfile] = useState(null);
  const [personalDetails, setPersonalDetails] = useState(null);
  const [professionalDetails, setProfessionalDetails] = useState(null);

  const navigateToPersonalDetails = (profileData) => {
    setUserProfile(profileData);
    setCurrentPage('personal-details');
  };

  if (currentPage === 'signup') {
    return (
      <Signup
        onNavigateToLogin={() => setCurrentPage('login')}
        onNavigateToPersonalDetails={navigateToPersonalDetails}
      />
    );
  }

  if (currentPage === 'login') {
    return (
      <Login
        onNavigateToSignup={() => setCurrentPage('signup')}
        onNavigateToPersonalDetails={navigateToPersonalDetails}
      />
    );
  }

  if (currentPage === 'personal-details') {
    return (
      <PersonalDetails
        userProfile={userProfile}
        savedDetails={personalDetails}
        onContinue={(details) => {
          setPersonalDetails(details);
          setCurrentPage('professional-details');
        }}
      />
    );
  }

  if (currentPage === 'professional-details') {
    return (
      <ProfessionalDetails
        savedDetails={professionalDetails}
        onBack={() => setCurrentPage('personal-details')}
        onSubmit={(details) => {
          setProfessionalDetails(details);
          setCurrentPage('review-application');
        }}
      />
    );
  }

  if (currentPage === 'review-application') {
    return (
      <ReviewApplication
        personalDetails={personalDetails}
        professionalDetails={professionalDetails}
        onBack={() => setCurrentPage('professional-details')}
        onSubmit={() => setCurrentPage('profile-submitted')}
      />
    );
  }

  if (currentPage === 'profile-submitted') {
    return <ProfileSubmitted />;
  }
}

export default App;
