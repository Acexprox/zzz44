import React, { useState } from 'react';
import styled from 'styled-components';
import { Shield, Zap, Star, Award } from 'lucide-react';

const Card3 = () => {
  const [downloadBtnPressed, setDownloadBtnPressed] = useState(false);

  const handleDownloadClick = (e) => {
    setDownloadBtnPressed(true);
    setTimeout(() => {
      setDownloadBtnPressed(false);
    }, 5000);
  };

  return (
    <StyledWrapper>
      <div className="card">
        {/* Glass morphism header */}
        <div className="glass-header">
          <div className="header-content">
            <h3 className="title">بطائق الكترونية</h3>
            <p className="subtitle">مسبقة الدفع</p>
          </div>
          <div className="header-glow"></div>
        </div>
        
        {/* Curved separator */}
        <div className="curved-separator">
          <svg viewBox="0 0 370 50" className="curve-svg">
            <path d="M0,25 Q185,0 370,25 L370,50 L0,50 Z" fill="url(#goldGradient)"/>
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffd700"/>
                <stop offset="50%" stopColor="#ffed4a"/>
                <stop offset="100%" stopColor="#ffd700"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Hexagonal info cards */}
        <div className="hex-grid">
          <div className="hex-card hex1">
            <div className="hex-content">
              <div className="hex-title">فئات متعددة</div>
              <div className="hex-desc">مالية، العاب، تسوق</div>
            </div>
          </div>
          <div className="hex-card hex2">
            <div className="hex-content">
              <div className="hex-title">توافق عالمي</div>
              <div className="hex-desc">منصات، تطبيقات، مواقع</div>
            </div>
          </div>
          <div className="hex-card hex3">
            <div className="hex-content">
              <div className="hex-title">باقات متنوعة</div>
            </div>
          </div>
        </div>
        
        {/* Morphing action button */}
        <div className="morph-btn-container">
          <button
            className={`morph-btn ${downloadBtnPressed ? 'morphed' : ''}`}
            onClick={handleDownloadClick}
          >
            <span className="btn-text">المزيد</span>
          </button>
        </div>
        
        {/* Pulsing progress ring */}
        <div className="progress-ring">
          <svg className="ring-svg" viewBox="0 0 100 100">
            <circle className="ring-bg" cx="50" cy="50" r="40"/>
            <circle className="ring-progress" cx="50" cy="50" r="40"/>
          </svg>
        </div>
        
        {/* Orbital icons */}
        <div className="orbital-container">
          <div className="orbit-icon orbit1">
            <div className="icon-sphere shield">
              <Shield size={16} />
            </div>
            <span>أمان</span>
          </div>
          <div className="orbit-icon orbit2">
            <div className="icon-sphere lightning">
              <Zap size={16} />
            </div>
            <span>سرعة</span>
          </div>
          <div className="orbit-icon orbit3">
            <div className="icon-sphere star">
              <Star size={16} />
            </div>
            <span>ثقة</span>
          </div>
          <div className="orbit-icon orbit4">
            <div className="icon-sphere award">
              <Award size={16} />
            </div>
            <span>جودة</span>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
    width: 370px;
    height: 620px;
    background: linear-gradient(160deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
    border-radius: 25px;
    position: relative;
    overflow: hidden;
    box-shadow: 
      0 25px 50px rgba(15, 15, 35, 0.6),
      0 0 100px rgba(26, 26, 46, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);
    margin: 0 auto;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .card:hover {
    transform: translateY(-15px) scale(1.02);
    box-shadow: 
      0 35px 70px rgba(15, 15, 35, 0.7),
      0 0 120px rgba(26, 26, 46, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.15);
  }

  .glass-header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 120px;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .header-content {
    text-align: center;
    z-index: 2;
  }

  .title {
    color: white;
    font-size: 22px;
    font-weight: 800;
    margin: 0 0 4px 0;
    font-family: 'Tajawal', Arial, sans-serif;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  }

  .subtitle {
    color: rgba(255, 255, 255, 0.7);
    font-size: 14px;
    font-weight: 600;
    margin: 0;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .header-glow {
    position: absolute;
    top: -50%;
    left: -50%;
    right: -50%;
    bottom: -50%;
    background: radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, transparent 70%);
    animation: headerPulse 4s ease-in-out infinite;
  }

  .curved-separator {
    position: absolute;
    top: 120px;
    left: 0;
    right: 0;
    height: 50px;
  }

  .curve-svg {
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 4px 8px rgba(255, 215, 0, 0.3));
  }

  .hex-grid {
    position: absolute;
    top: 200px;
    left: 30px;
    right: 30px;
    height: 250px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .hex-card {
    height: 70px;
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0;
    clip-path: polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.4s ease;
    opacity: 0;
    transform: translateX(-50px);
  }

  .hex1 { animation: slideInHex 0.8s ease-out 2s forwards; }
  .hex2 { animation: slideInHex 0.8s ease-out 4s forwards; }
  .hex3 { animation: slideInHex 0.8s ease-out 6s forwards; }

  .hex-card:hover {
    background: rgba(255, 215, 0, 0.15);
    border-color: rgba(255, 215, 0, 0.3);
    transform: translateX(10px) scale(1.05);
  }

  .hex-content {
    text-align: center;
    padding: 0 20px;
  }

  .hex-title {
    color: white;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 4px;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .hex-desc {
    color: rgba(255, 255, 255, 0.6);
    font-size: 11px;
    font-weight: 500;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .morph-btn-container {
    position: absolute;
    bottom: 120px;
    left: 50%;
    transform: translateX(-50%);
  }

  .morph-btn {
    width: 80px;
    height: 35px;
    border: none;
    background: linear-gradient(45deg, #667eea, #764ba2);
    border-radius: 20px;
    color: white;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .morph-btn:hover {
    transform: scale(1.1) rotate(-2deg);
    border-radius: 25px;
  }

  .morph-btn.morphed {
    background: linear-gradient(45deg, #00ff88, #00cc66);
    border-radius: 50%;
    width: 35px;
    height: 35px;
    box-shadow: 
      0 0 30px rgba(0, 255, 136, 0.6),
      0 8px 20px rgba(0, 255, 136, 0.3);
  }

  .progress-ring {
    position: absolute;
    bottom: 120px;
    right: 30px;
    width: 50px;
    height: 50px;
  }

  .ring-svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .ring-bg {
    fill: none;
    stroke: rgba(255, 255, 255, 0.1);
    stroke-width: 3;
  }

  .ring-progress {
    fill: none;
    stroke: #ffd700;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-dasharray: 251.2;
    stroke-dashoffset: 251.2;
    animation: ringProgress 15s ease-out forwards;
    filter: drop-shadow(0 0 5px #ffd700);
  }

  .orbital-container {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 300px;
    height: 60px;
  }

  .orbit-icon {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    opacity: 0;
    animation: orbitIn 0.6s ease-out forwards;
  }

  .orbit1 { left: 0; animation-delay: 3s; }
  .orbit2 { left: 75px; animation-delay: 6s; }
  .orbit3 { left: 150px; animation-delay: 9s; }
  .orbit4 { left: 225px; animation-delay: 12s; }

  .icon-sphere {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    transition: all 0.3s ease;
  }

  .icon-sphere.shield { color: #10b981; }
  .icon-sphere.lightning { color: #f59e0b; }
  .icon-sphere.star { color: #3b82f6; }
  .icon-sphere.award { color: #ef4444; }

  .icon-sphere:hover {
    transform: scale(1.2) rotate(360deg);
    box-shadow: 0 0 20px currentColor;
  }

  .orbit-icon span {
    color: rgba(255, 255, 255, 0.8);
    font-size: 10px;
    font-weight: 600;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  @keyframes headerPulse {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 0.6; }
  }

  @keyframes slideInHex {
    0% { opacity: 0; transform: translateX(-50px); }
    100% { opacity: 1; transform: translateX(0); }
  }

  @keyframes ringProgress {
    0% { stroke-dashoffset: 251.2; }
    100% { stroke-dashoffset: 0; }
  }

  @keyframes orbitIn {
    0% { opacity: 0; transform: translateY(20px) scale(0); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
`;

export default Card3;