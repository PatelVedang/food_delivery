import React from 'react';

const DownloadBanner = () => {
  return (
    <div id='downloadApp' style={{ textAlign: 'center', padding: '20px' }}>
      <h1>For Better Experience Download Tomato App</h1>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
        <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
          <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" style={{ height: '60px' }} />
        </a>
        <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
          <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" style={{ height: '60px' }} />
        </a>
      </div>
    </div>
  );
};

export default DownloadBanner;
