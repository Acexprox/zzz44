import React, { useState } from 'react';
import styled from 'styled-components';
import { Shield, Zap, Star, Award } from 'lucide-react';

const Card5 = () => {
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
        {/* Holographic border */}
        <div className="holo-border"></div>
        
        {/* Floating header */}
        <div className="floating-header">
          <div className="header-orb"></div>
          <div className="header-text">
            <h3 className="cyber-title">بطائق الكترونية</h3>
            <span className="cyber-subtitle">مسبقة الدفع</span>
          </div>
          <div className="header-pulse"></div>
        </div>
        
        {/* Laser divider */}
        <div className="laser-divider">
          <div className="laser-beam"></div>
          <div className="laser-particles">
            <div className="particle"></div>
            <div className="particle"></div>
            <div className="particle"></div>
          </div>
        </div>
        
        {/* Data matrix panels */}
        <div className="matrix-container">
          <div className="data-panel panel1">
            <div className="panel-glow"></div>
            <div className="panel-content">
              <div className="data-header">فئات متعددة</div>
              <div className="data-stream">مالية، العاب، تسوق</div>
            </div>
          </div>
          <div className="data-panel panel2">
            <div className="panel-glow"></div>
            <div className="panel-content">
              <div className="data-header">توافق عالمي</div>
              <div className="data-stream">منصات، تطبيقات، مواقع</div>
            </div>
          </div>
          <div className="data-panel panel3 special">
            <div className="panel-glow special-glow"></div>
            <div className="panel-content">
              <div className="data-header">باقات متنوعة</div>
            </div>
          </div>
        </div>
        
        {/* Quantum button */}
        <div className="quantum-btn-container">
          <button
            className={`quantum-btn ${downloadBtnPressed ? 'quantum-active' : ''}`}
            onClick={handleDownloadClick}
          >
            <div className="quantum-core"></div>
            <span className="quantum-text">المزيد</span>
            <div className="quantum-rings">
              <div className="ring ring1"></div>
              <div className="ring ring2"></div>
            </div>
          </button>
        </div>
        
        {/* Circuit progress */}
        <div className="circuit-progress">
          <div className="circuit-path">
            <div className="circuit-node start"></div>
            <div className="circuit-line line1"></div>
            <div className="circuit-node mid"></div>
            <div className="circuit-line line2"></div>
            <div className="circuit-node end"></div>
          </div>
          <div className="data-flow"></div>
        </div>
        
        {/* Holographic icons */}
        <div className="holo-icons">
          <div className="holo-icon icon-shield">
            <div className="icon-projection">
              <Shield size={16} />
            </div>
            <div className="icon-base"></div>
            <span className="icon-label">أمان</span>
          </div>
          <div className="holo-icon icon-lightning">
            <div className="icon-projection">
              <Zap size={16} />
            </div>
            <div className="icon-base"></div>
            <span className="icon-label">سرعة</span>
          </div>
          <div className="holo-icon icon-star">
            <div className="icon-projection">
              <Star size={16} />
            </div>
            <div className="icon-base"></div>
            <span className="icon-label">ثقة</span>
          </div>
          <div className="holo-icon icon-award">
            <div className="icon-projection">
              <Award size={16} />
            </div>
            <div className="icon-base"></div>
            <span className="icon-label">جودة</span>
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
    background: radial-gradient(ellipse at center, #0a0a0a 0%, #000000 100%);
    border-radius: 20px;
    position: relative;
    overflow: hidden;
    margin: 0 auto;
    transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
    box-shadow: 
      0 0 50px rgba(0, 255, 255, 0.2),
      0 20px 40px rgba(0, 0, 0, 0.8),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);
  }

  .card:hover {
    transform: translateY(-15px) scale(1.03);
    box-shadow: 
      0 0 80px rgba(0, 255, 255, 0.4),
      0 30px 60px rgba(0, 0, 0, 0.9),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  .holo-border {
    position: absolute;
    top: 2px;
    left: 2px;
    right: 2px;
    bottom: 2px;
    border-radius: 18px;
    background: linear-gradient(45deg, 
      transparent, 
      rgba(0, 255, 255, 0.3), 
      transparent, 
      rgba(255, 0, 255, 0.3), 
      transparent
    );
    background-size: 400% 400%;
    animation: holoBorderFlow 4s ease-in-out infinite;
    pointer-events: none;
  }

  .floating-header {
    position: absolute;
    top: 20px;
    left: 30px;
    right: 30px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(0, 255, 255, 0.05);
    backdrop-filter: blur(20px);
    border-radius: 15px;
    border: 1px solid rgba(0, 255, 255, 0.2);
    padding: 0 20px;
  }

  .header-orb {
    width: 40px;
    height: 40px;
    background: radial-gradient(circle, #00ffff, #0088ff);
    border-radius: 50%;
    box-shadow: 
      0 0 20px rgba(0, 255, 255, 0.8),
      inset 0 0 10px rgba(255, 255, 255, 0.3);
    animation: orbPulse 2s ease-in-out infinite;
  }

  .header-text {
    flex: 1;
    text-align: center;
    padding: 0 20px;
  }

  .cyber-title {
    color: #00ffff;
    font-size: 20px;
    font-weight: 800;
    margin: 0 0 4px 0;
    font-family: 'Tajawal', Arial, sans-serif;
    text-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
    animation: textGlow 3s ease-in-out infinite alternate;
  }

  .cyber-subtitle {
    color: rgba(0, 255, 255, 0.7);
    font-size: 12px;
    font-weight: 600;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .header-pulse {
    width: 30px;
    height: 30px;
    border: 2px solid rgba(255, 0, 255, 0.5);
    border-radius: 50%;
    animation: pulseBorder 1.5s ease-in-out infinite;
  }

  .laser-divider {
    position: absolute;
    top: 120px;
    left: 0;
    right: 0;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .laser-beam {
    width: 80%;
    height: 2px;
    background: linear-gradient(90deg, 
      transparent, 
      #ff0080, 
      #ff0080, 
      transparent
    );
    box-shadow: 0 0 10px #ff0080;
    animation: laserScan 3s ease-in-out infinite;
  }

  .laser-particles {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    gap: 20px;
  }

  .particle {
    width: 4px;
    height: 4px;
    background: #ff0080;
    border-radius: 50%;
    box-shadow: 0 0 5px #ff0080;
    animation: particleFloat 2s ease-in-out infinite;
  }

  .particle:nth-child(2) { animation-delay: 0.7s; }
  .particle:nth-child(3) { animation-delay: 1.4s; }

  .matrix-container {
    position: absolute;
    top: 160px;
    left: 30px;
    right: 30px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .data-panel {
    position: relative;
    background: rgba(0, 255, 255, 0.03);
    border: 1px solid rgba(0, 255, 255, 0.2);
    border-radius: 12px;
    padding: 20px;
    backdrop-filter: blur(15px);
    transition: all 0.4s ease;
    opacity: 0;
    transform: translateX(50px);
  }

  .panel1 { animation: slideInMatrix 0.8s ease-out 2s forwards; }
  .panel2 { animation: slideInMatrix 0.8s ease-out 4s forwards; }
  .panel3 { animation: slideInMatrix 0.8s ease-out 6s forwards; }

  .data-panel.special {
    background: rgba(255, 0, 128, 0.05);
    border-color: rgba(255, 0, 128, 0.3);
  }

  .data-panel:hover {
    transform: translateX(-10px) scale(1.02);
    background: rgba(0, 255, 255, 0.08);
  }

  .panel-glow {
    position: absolute;
    top: -1px;
    left: -1px;
    right: -1px;
    bottom: -1px;
    background: linear-gradient(45deg, transparent, rgba(0, 255, 255, 0.1), transparent);
    border-radius: 12px;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .special-glow {
    background: linear-gradient(45deg, transparent, rgba(255, 0, 128, 0.2), transparent);
  }

  .data-panel:hover .panel-glow {
    opacity: 1;
  }

  .data-header {
    color: #00ffff;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 8px;
    font-family: 'Tajawal', Arial, sans-serif;
    text-shadow: 0 0 5px rgba(0, 255, 255, 0.5);
  }

  .data-stream {
    color: rgba(0, 255, 255, 0.6);
    font-size: 12px;
    font-weight: 500;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .quantum-btn-container {
    position: absolute;
    bottom: 120px;
    left: 50%;
    transform: translateX(-50%);
  }

  .quantum-btn {
    position: relative;
    width: 70px;
    height: 70px;
    border: none;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 255, 255, 0.2), rgba(0, 255, 255, 0.05));
    cursor: pointer;
    transition: all 0.4s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .quantum-core {
    position: absolute;
    width: 30px;
    height: 30px;
    background: radial-gradient(circle, #00ffff, #0088ff);
    border-radius: 50%;
    animation: coreRotate 4s linear infinite;
  }

  .quantum-text {
    color: #00ffff;
    font-size: 10px;
    font-weight: 700;
    z-index: 2;
    font-family: 'Tajawal', Arial, sans-serif;
    text-shadow: 0 0 5px rgba(0, 255, 255, 0.8);
  }

  .quantum-rings {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .ring {
    position: absolute;
    border: 1px solid rgba(0, 255, 255, 0.3);
    border-radius: 50%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .ring1 {
    width: 50px;
    height: 50px;
    animation: ringRotate 3s linear infinite;
  }

  .ring2 {
    width: 65px;
    height: 65px;
    animation: ringRotate 4s linear infinite reverse;
  }

  .quantum-btn:hover {
    transform: translateX(-50%) scale(1.1);
  }

  .quantum-btn.quantum-active {
    background: radial-gradient(circle, rgba(0, 255, 136, 0.3), rgba(0, 255, 136, 0.1));
  }

  .quantum-btn.quantum-active .quantum-core {
    background: radial-gradient(circle, #00ff88, #00cc66);
  }

  .quantum-btn.quantum-active .quantum-text {
    color: #00ff88;
    text-shadow: 0 0 10px rgba(0, 255, 136, 1);
  }

  .circuit-progress {
    position: absolute;
    bottom: 80px;
    left: 50px;
    right: 50px;
    height: 20px;
  }

  .circuit-path {
    display: flex;
    align-items: center;
    height: 100%;
  }

  .circuit-node {
    width: 8px;
    height: 8px;
    background: rgba(0, 255, 255, 0.5);
    border-radius: 50%;
    z-index: 2;
  }

  .circuit-node.start {
    background: #00ffff;
    box-shadow: 0 0 10px #00ffff;
    animation: nodeActive 2s ease-in-out infinite;
  }

  .circuit-line {
    flex: 1;
    height: 2px;
    background: rgba(0, 255, 255, 0.3);
    position: relative;
  }

  .data-flow {
    position: absolute;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
    width: 20px;
    height: 4px;
    background: linear-gradient(90deg, transparent, #00ffff, transparent);
    animation: dataTransfer 8s ease-in-out infinite;
  }

  .holo-icons {
    position: absolute;
    bottom: 20px;
    left: 30px;
    right: 30px;
    display: flex;
    justify-content: space-between;
    gap: 15px;
  }

  .holo-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    opacity: 0;
    transform: scale(0);
  }

  .icon-shield { animation: holoAppear 0.6s ease-out 3s forwards; }
  .icon-lightning { animation: holoAppear 0.6s ease-out 6s forwards; }
  .icon-star { animation: holoAppear 0.6s ease-out 9s forwards; }
  .icon-award { animation: holoAppear 0.6s ease-out 12s forwards; }

  .icon-projection {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: radial-gradient(circle, transparent 40%, rgba(0, 255, 255, 0.1) 41%, transparent 42%);
    border: 1px solid rgba(0, 255, 255, 0.3);
    transition: all 0.3s ease;
  }

  .icon-shield .icon-projection { color: #10b981; border-color: rgba(16, 185, 129, 0.3); }
  .icon-lightning .icon-projection { color: #f59e0b; border-color: rgba(245, 158, 11, 0.3); }
  .icon-star .icon-projection { color: #3b82f6; border-color: rgba(59, 130, 246, 0.3); }
  .icon-award .icon-projection { color: #ef4444; border-color: rgba(239, 68, 68, 0.3); }

  .icon-projection:hover {
    transform: scale(1.2) rotateY(180deg);
    box-shadow: 0 0 20px currentColor;
  }

  .icon-base {
    width: 24px;
    height: 3px;
    background: radial-gradient(ellipse, rgba(0, 255, 255, 0.3), transparent);
    border-radius: 50%;
    animation: baseGlow 2s ease-in-out infinite alternate;
  }

  .icon-label {
    color: rgba(0, 255, 255, 0.7);
    font-size: 9px;
    font-weight: 600;
    font-family: 'Tajawal', Arial, sans-serif;
    text-shadow: 0 0 3px rgba(0, 255, 255, 0.5);
  }

  @keyframes holoBorderFlow {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  @keyframes orbPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }

  @keyframes textGlow {
    0% { text-shadow: 0 0 10px rgba(0, 255, 255, 0.8); }
    100% { text-shadow: 0 0 20px rgba(0, 255, 255, 1), 0 0 30px rgba(0, 255, 255, 0.5); }
  }

  @keyframes pulseBorder {
    0%, 100% { transform: scale(1); border-color: rgba(255, 0, 255, 0.5); }
    50% { transform: scale(1.2); border-color: rgba(255, 0, 255, 1); }
  }

  @keyframes laserScan {
    0%, 100% { opacity: 0.5; transform: scaleX(0.5); }
    50% { opacity: 1; transform: scaleX(1); }
  }

  @keyframes particleFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  @keyframes slideInMatrix {
    0% { opacity: 0; transform: translateX(50px); }
    100% { opacity: 1; transform: translateX(0); }
  }

  @keyframes coreRotate {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes ringRotate {
    0% { transform: translate(-50%, -50%) rotate(0deg); }
    100% { transform: translate(-50%, -50%) rotate(360deg); }
  }

  @keyframes nodeActive {
    0%, 100% { box-shadow: 0 0 10px #00ffff; }
    50% { box-shadow: 0 0 20px #00ffff, 0 0 30px #00ffff; }
  }

  @keyframes dataTransfer {
    0% { left: 0; }
    100% { left: calc(100% - 20px); }
  }

  @keyframes holoAppear {
    0% { opacity: 0; transform: scale(0) rotateY(180deg); }
    50% { transform: scale(1.2) rotateY(90deg); }
    100% { opacity: 1; transform: scale(1) rotateY(0deg); }
  }

  @keyframes baseGlow {
    0% { opacity: 0.3; }
    100% { opacity: 0.8; }
  }
`;

export default Card5;