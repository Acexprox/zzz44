import React, { useState } from 'react';
import styled from 'styled-components';
import { Shield, Zap, Star, Award } from 'lucide-react';

const Card4 = () => {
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
        {/* Layered paper design */}
        <div className="paper-layer layer1"></div>
        <div className="paper-layer layer2"></div>
        <div className="paper-layer layer3"></div>
        
        {/* Floating header with interactive frame */}
        <div className="floating-header">
          <div className="header-orb"></div>
          <div className="header-text">
            <h3 className="main-text">بطائق الكترونية</h3>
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
        
        {/* Accordion info panels */}
        <div className="accordion-container">
          <div className="accordion-item item1">
            <div className="accordion-header">
              <span className="accordion-title">فئات متعددة</span>
              <div className="accordion-icon">+</div>
            </div>
            <div className="accordion-body">مالية، العاب، تسوق</div>
          </div>
          <div className="accordion-item item2">
            <div className="accordion-header">
              <span className="accordion-title">توافق عالمي</span>
              <div className="accordion-icon">+</div>
            </div>
            <div className="accordion-body">منصات، تطبيقات، مواقع</div>
          </div>
          <div className="accordion-item item3">
            <div className="accordion-header centered">
              <span className="accordion-title">باقات متنوعة</span>
            </div>
          </div>
        </div>
        
        {/* Vintage button */}
        <div className="vintage-btn-container">
          <button
            className={`vintage-btn ${downloadBtnPressed ? 'activated' : ''}`}
            onClick={handleDownloadClick}
          >
            <span className="btn-shadow"></span>
            <span className="btn-text">المزيد</span>
          </button>
        </div>
        
        {/* Subtle progress indicator */}
        <div className="subtle-progress">
          <div className="progress-dots">
            <div className="dot dot-1"></div>
            <div className="dot dot-2"></div>
            <div className="dot dot-3"></div>
            <div className="dot dot-4"></div>
            <div className="dot dot-5"></div>
          </div>
          <div className="progress-line">
            <div className="line-fill"></div>
          </div>
        </div>
        
        {/* Orbital icons */}
        <div className="orbital-container">
          <div className="orbit-icon orbit1">
            <div className="icon-sphere award">
              <Award size={16} />
            </div>
            <span>جودة</span>
          </div>
          <div className="orbit-icon orbit2">
            <div className="icon-sphere star">
              <Star size={16} />
            </div>
            <span>ثقة</span>
          </div>
          <div className="orbit-icon orbit3">
            <div className="icon-sphere lightning">
              <Zap size={16} />
            </div>
            <span>سرعة</span>
          </div>
          <div className="orbit-icon orbit4">
            <div className="icon-sphere shield">
              <Shield size={16} />
            </div>
            <span>أمان</span>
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
    background: #fefcf8;
    border-radius: 15px;
    position: relative;
    overflow: hidden;
    box-shadow: 
      0 15px 35px rgba(139, 69, 19, 0.15),
      0 5px 15px rgba(0, 0, 0, 0.05),
      inset 0 2px 0 rgba(255, 255, 255, 0.9);
    margin: 0 auto;
    transition: all 0.4s ease;
    border: 2px solid rgba(212, 175, 55, 0.6);
  }

  .card:hover {
    transform: translateY(-8px) rotateY(5deg);
    box-shadow: 
      0 25px 50px rgba(139, 69, 19, 0.2),
      0 10px 25px rgba(0, 0, 0, 0.08),
      inset 0 2px 0 rgba(255, 255, 255, 0.95);
  }

  .paper-layer {
    position: absolute;
    background: linear-gradient(145deg, #fefcf8, #fdfbf6);
    border-radius: 15px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    border: 1px solid rgba(212, 175, 55, 0.3);
  }

  .layer1 {
    top: 8px; left: 8px; right: 8px; bottom: 8px;
    background: linear-gradient(145deg, #fdfaf5, #faf7f0);
    border: 1px solid rgba(212, 175, 55, 0.25);
  }

  .layer2 {
    top: 16px; left: 16px; right: 16px; bottom: 16px;
    background: linear-gradient(145deg, #fcf9f3, #f8f5ee);
    border: 1px solid rgba(212, 175, 55, 0.2);
  }

  .layer3 {
    top: 24px; left: 24px; right: 24px; bottom: 24px;
    background: linear-gradient(145deg, #fbf8f2, #f6f3ec);
    border: 1px solid rgba(212, 175, 55, 0.15);
  }

  .floating-header {
    position: absolute;
    top: 30px;
    left: 30px;
    right: 30px;
    height: 90px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(212, 175, 55, 0.08);
    backdrop-filter: blur(20px);
    border-radius: 15px;
    border: 2px solid rgba(212, 175, 55, 0.35);
    padding: 0 20px;
    z-index: 10;
    box-shadow: 
      0 8px 25px rgba(212, 175, 55, 0.15),
      inset 0 1px 0 rgba(255, 255, 255, 0.4);
  }

  .header-orb {
    width: 45px;
    height: 45px;
    background: radial-gradient(circle, #d4af37, #b8941f);
    border-radius: 50%;
    box-shadow: 
      0 0 25px rgba(212, 175, 55, 0.8),
      inset 0 0 15px rgba(255, 255, 255, 0.3);
    animation: orbPulse 2.5s ease-in-out infinite;
    border: 2px solid rgba(255, 255, 255, 0.3);
  }

  .header-text {
    flex: 1;
    text-align: center;
    padding: 0 20px;
  }

  .main-text {
    font-size: 24px;
    font-weight: 800;
    color: #654321;
    margin: 0 0 8px 0;
    font-family: 'Tajawal', Arial, sans-serif;
    text-shadow: 
      1px 1px 0 #f5f5f5,
      -1px -1px 0 #ccc,
      2px 2px 0 #ddd;
    filter: drop-shadow(0 2px 4px rgba(139, 69, 19, 0.2));
  }

  .sub-badge {
    display: inline-block;
    background: transparent;
    color: transparent;
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
    font-family: 'Tajawal', Arial, sans-serif;
    margin-top: -15px;
    -webkit-text-stroke: 1px #d4af37;
    text-stroke: 1px #d4af37;
  }

  .header-pulse {
    width: 35px;
    height: 35px;
    border: 3px solid rgba(212, 175, 55, 0.5);
    border-radius: 50%;
    animation: pulseBorder 2s ease-in-out infinite;
    position: relative;
  }

  .header-pulse::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 15px;
    height: 15px;
    background: radial-gradient(circle, #d4af37, #b8941f);
    border-radius: 50%;
    animation: innerPulse 2s ease-in-out infinite;
  }

  .laser-divider {
    position: absolute;
    top: 140px;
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

  .accordion-container {
    position: absolute;
    top: 170px;
    left: 40px;
    right: 40px;
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .accordion-item {
    background: linear-gradient(145deg, #fff, #f5f5f5);
    border-radius: 10px;
    box-shadow: 
      0 4px 8px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.8);
    overflow: hidden;
    transition: all 0.4s ease;
    opacity: 0;
    transform: translateX(-30px);
  }

  .item1 { animation: slideInAccordion 0.6s ease-out 2s forwards; }
  .item2 { animation: slideInAccordion 0.6s ease-out 4s forwards; }
  .item3 { animation: slideInAccordion 0.6s ease-out 6s forwards; }

  .accordion-item:hover {
    transform: translateX(5px) scale(1.02);
    box-shadow: 
      0 6px 12px rgba(0, 0, 0, 0.15),
      inset 0 1px 0 rgba(255, 255, 255, 0.9);
  }

  .accordion-header {
    padding: 15px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: linear-gradient(145deg, #f9f9f9, #efefef);
    border-bottom: 1px solid rgba(139, 69, 19, 0.1);
  }

  .accordion-header.centered {
    justify-content: center;
    background: linear-gradient(145deg, #fff5cc, #f0e6a0);
  }

  .accordion-title {
    font-size: 14px;
    font-weight: 700;
    color: #654321;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .accordion-icon {
    width: 20px;
    height: 20px;
    background: linear-gradient(145deg, #d4af37, #b8941f);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 12px;
    font-weight: bold;
  }

  .accordion-body {
    padding: 12px 20px;
    color: #555;
    font-size: 12px;
    font-weight: 500;
    font-family: 'Tajawal', Arial, sans-serif;
    background: #fafafa;
  }

  .vintage-btn-container {
    position: absolute;
    bottom: 100px;
    left: 50px;
  }

  .vintage-btn {
    position: relative;
    background: linear-gradient(145deg, #8b4513, #654321);
    border: 2px solid #d4af37;
    border-radius: 8px;
    color: #f7f3e9;
    padding: 12px 24px;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    font-family: 'Tajawal', Arial, sans-serif;
    box-shadow: 
      0 4px 8px rgba(139, 69, 19, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  .vintage-btn:hover {
    transform: translateY(-2px);
    box-shadow: 
      0 6px 12px rgba(139, 69, 19, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
  }

  .vintage-btn.activated {
    background: linear-gradient(145deg, #10b981, #0d9665);
    border-color: #34d399;
    box-shadow: 
      0 0 20px rgba(16, 185, 129, 0.5),
      0 4px 8px rgba(16, 185, 129, 0.3);
  }

  .subtle-progress {
    position: absolute;
    bottom: 80px;
    left: 40px;
    right: 40px;
    height: 20px;
  }

  .progress-dots {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .dot {
    width: 6px;
    height: 6px;
    background: #ddd;
    border-radius: 50%;
    transition: all 0.3s ease;
    opacity: 0;
  }

  .dot-1 { animation: dotAppear 0.3s ease-out 4s forwards; }
  .dot-2 { animation: dotAppear 0.3s ease-out 6s forwards; }
  .dot-3 { animation: dotAppear 0.3s ease-out 8s forwards; }
  .dot-4 { animation: dotAppear 0.3s ease-out 10s forwards; }
  .dot-5 { animation: dotAppear 0.3s ease-out 12s forwards; }

  .dot.active {
    background: #ff6b6b;
    transform: scale(1.5);
  }

  .progress-line {
    height: 2px;
    background: #eee;
    border-radius: 1px;
    overflow: hidden;
  }

  .line-fill {
    height: 100%;
    background: linear-gradient(90deg, #ff6b6b, #ffd93d);
    width: 0%;
    border-radius: 1px;
    animation: lineProgress 10s ease-out 4s forwards;
  }

  .orbital-container {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 260px;
    height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .orbit-icon {
    position: static;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    opacity: 0;
    animation: orbitIn 0.6s ease-out forwards;
  }

  .orbit1 { animation-delay: 3s; }
  .orbit2 { animation-delay: 6s; }
  .orbit3 { animation-delay: 9s; }
  .orbit4 { animation-delay: 12s; }

  .icon-sphere {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(212, 175, 55, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(212, 175, 55, 0.2);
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
    color: #654321;
    font-size: 10px;
    font-weight: 600;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  @keyframes slideInAccordion {
    0% { opacity: 0; transform: translateX(-30px); }
    100% { opacity: 1; transform: translateX(0); }
  }

  @keyframes dotAppear {
    0% { opacity: 0; transform: scale(0); }
    100% { opacity: 1; transform: scale(1); }
  }

  @keyframes lineProgress {
    0% { width: 0%; }
    100% { width: 100%; }
  }

  @keyframes orbitIn {
    0% { opacity: 0; transform: translateY(20px) scale(0); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }

  @keyframes orbPulse {
    0%, 100% { 
      transform: scale(1);
      box-shadow: 
        0 0 25px rgba(212, 175, 55, 0.8),
        inset 0 0 15px rgba(255, 255, 255, 0.3);
    }
    50% { 
      transform: scale(1.1);
      box-shadow: 
        0 0 35px rgba(212, 175, 55, 1),
        inset 0 0 20px rgba(255, 255, 255, 0.5);
    }
  }

  @keyframes pulseBorder {
    0%, 100% { 
      transform: scale(1); 
      border-color: rgba(212, 175, 55, 0.5);
      box-shadow: 0 0 10px rgba(212, 175, 55, 0.3);
    }
    50% { 
      transform: scale(1.2); 
      border-color: rgba(212, 175, 55, 1);
      box-shadow: 0 0 20px rgba(212, 175, 55, 0.6);
    }
  }

  @keyframes innerPulse {
    0%, 100% { 
      transform: translate(-50%, -50%) scale(1);
      opacity: 1;
    }
    50% { 
      transform: translate(-50%, -50%) scale(1.3);
      opacity: 0.7;
    }
  }

  @keyframes laserScan {
    0%, 100% { 
      opacity: 0.5; 
      transform: scaleX(0.5); 
    }
    50% { 
      opacity: 1; 
      transform: scaleX(1); 
    }
  }

  @keyframes particleFloat {
    0%, 100% { 
      transform: translateY(0); 
      opacity: 1;
    }
    50% { 
      transform: translateY(-10px); 
      opacity: 0.7;
    }
  }
`;

export default Card4;