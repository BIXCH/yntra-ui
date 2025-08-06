import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ backgroundColor: '#E5E5E5', height: '100vh', paddingTop: '60px' }}>
      <div className="window" style={{ width: '800px', margin: 'auto' }}>
        <div className="title-bar">
          <div className="title-bar-text">Yntra.exe</div>
        </div>
        <div className="window-body">
          <p style={{ fontSize: '25px', fontWeight: 'bold' }}>
            Welcome 🎧
          </p>
          <p style={{fontSize:'15px', fontWeight: 'bold'}}>
            Your personal emotion-powered music player, styled with a retro twist.
            
          </p>
          <div style={{ marginTop: '50px' }}>
            <Link to="/emotion">
              <button>Go to Emotion Input</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
