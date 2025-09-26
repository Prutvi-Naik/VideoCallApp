import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const Home = () => {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isCoupleMode, setIsCoupleMode] = useState(true); // Couple mode toggle
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e?.preventDefault();
    
    if (!input.trim()) {
      setError("Please enter your special room code");
      return;
    }

    if (input.length < 3) {
      setError("Room code must be at least 3 characters long");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate API call or validation
    setTimeout(() => {
      navigate(`/videoPage/${input.trim()}`);
      setIsLoading(false);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      submitHandler();
    }
  };
   const generateRandomRoom = () => {
    const randomId = 'RANDOM@nf!`.39';
    setInput(randomId);
    setError("");
    };
  


  return (
    <div className={`home-container ${isCoupleMode ? 'couple-theme' : 'default-theme'}`}>
      <div className="home-background">
        <div className="background-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          {isCoupleMode && (
            <>
              <div className="heart heart-1">💖</div>
              <div className="heart heart-2">💕</div>
              <div className="heart heart-3">💘</div>
            </>
          )}
        </div>
      </div>
      
      <div className="home-content">
        <div className="home-card">
          {/* Theme Toggle */}
          <div className="theme-toggle">
            <button 
              className={`toggle-btn ${isCoupleMode ? 'active' : ''}`}
              onClick={() => setIsCoupleMode(true)}
            >
              💑 Couple Mode
            </button>
            <button 
              className={`toggle-btn ${!isCoupleMode ? 'active' : ''}`}
              onClick={() => setIsCoupleMode(false)}
            >
              👥 Group Mode
            </button>
          </div>

          <div className="home-header">
            <div className="logo">
              <span className="logo-icon">
                {isCoupleMode ? '💝' : '🎥'}
              </span>
              <span className="logo-text">
                {isCoupleMode ? 'LoveConnect' : 'VideoMeet'}
              </span>
            </div>
            <h1 className="home-title">
              {isCoupleMode ? 'Create Your Comfert Space' : 'Start Your Video Conference'}
            </h1>
            <p className="home-subtitle">
              {isCoupleMode 
                ? 'Enter your special code to connect with your loved one' 
                : 'Enter a room ID to join or create a new meeting'
              }
            </p>
          </div>

          <form onSubmit={submitHandler} className="home-form">
            <div className="input-group">
              <label htmlFor="roomId" className="input-label">
                {isCoupleMode ? 'Your Special Code' : 'Room ID'}
              </label>
              <div className="input-wrapper">
                <input
                  id="roomId"
                  type="text"
                  placeholder={isCoupleMode ? "Enter your romantic code..." : "Enter room ID (e.g., MYROOM123)"}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setError("");
                  }}
                  onKeyPress={handleKeyPress}
                  className={`input-field ${error ? "input-error" : ""}`}
                  disabled={isLoading}
                  maxLength={20}
                />
                <button 
                  type="button" 
                  className="clear-button"
                  onClick={() => setInput("")}
                  style={{ display: input ? 'block' : 'none' }}
                >
                  ×
                </button>
              </div>
              {error && <span className="error-message">{error}</span>}
            </div>

            <div className="button-group">
              <button
                type="submit"
                className={`join-button primary-button ${isCoupleMode ? 'romantic-button' : ''}`}
                disabled={isLoading || !input.trim()}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    {isCoupleMode ? 'Connecting Hearts...' : 'Joining Room...'}
                  </>
                ) : (
                  <>
                    <span className="button-icon">
                      {isCoupleMode ? '💞' : '🚀'}
                    </span>
                    {isCoupleMode ? 'Start  Call' : 'Join Meeting'}
                  </>
                )}
              </button>
              
              {!isCoupleMode && <div className="divider">
                <span>or</span>
              </div>}
              
              <div className="secondary-buttons">
               { !isCoupleMode && <button
                  type="button"
                  onClick={isCoupleMode ? console.log("rMOde") : generateRandomRoom}
                  className="generate-button secondary-button"
                  disabled={isLoading}
                >
                  <span className="button-icon">
                    {isCoupleMode ? '🎯' : '🎲'}
                  </span>
                  {'Create Random Room'}
                </button>}
                
              </div>
            </div>
          </form>

          <div className="home-features">
            <h3 className="features-title">
              {isCoupleMode ? 'Perfect for Couples' : 'Why Choose Us?'}
            </h3>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  {isCoupleMode ? '🔒' : '🔒'}
                </div>
                <h4>{isCoupleMode ? 'Private & Secure' : 'Secure & Private'}</h4>
                <p>
                  {isCoupleMode 
                    ? 'Your intimate moments stay between you two' 
                    : 'End-to-end encryption for your meetings'
                  }
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  {isCoupleMode ? '💖' : '⚡'}
                </div>
                <h4>{isCoupleMode ? 'Crystal Clear' : 'Lightning Fast'}</h4>
                <p>
                  {isCoupleMode 
                    ? 'HD video to see every smile clearly' 
                    : 'HD quality with low latency'
                  }
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  {isCoupleMode ? '🌹' : '💬'}
                </div>
                <h4>{isCoupleMode ? 'Romantic Features' : 'Real-time Chat'}</h4>
                <p>
                  {isCoupleMode 
                    ? 'Special effects and romantic backgrounds' 
                    : 'Built-in messaging and file sharing'
                  }
                </p>
              </div>
            </div>
          </div>

          {isCoupleMode && (
            <div className="couple-tips">
              <h4>💡 Romantic Ideas</h4>
              <div className="tips-grid">
                <span>• Virtual Date Nights</span>
                <span>• Watch Movies Together</span>
                <span>• Share Special Moments</span>
                <span>• Long Distance Romance</span>
              </div>
            </div>
          )}

          <footer className="home-footer">
            <p>
              {isCoupleMode 
                ? 'Made with 💕 for couples in love • Perfect for long distance relationships' 
                : 'No download required • Works on all devices • Free forever'
              }
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Home;