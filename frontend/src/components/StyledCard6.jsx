import React, { useState } from 'react';
import styled from 'styled-components';
import { Shield, Zap, Star, Award } from 'lucide-react';

const Card6 = () => {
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
        {/* Minimalist top section */}
        <div className="minimal-header">
          <div className="title-stack">
            <div className="primary-title">بطائق الكترونية</div>
            <div className="secondary-title">مسبقة الدفع</div>
          </div>
          <div className="accent-dot"></div>
        </div>
        
        {/* Clean divider line */}
        <div className="clean-divider">
          <div className="line-segment"></div>
          <div className="center-diamond"></div>
          <div className="line-segment"></div>
        </div>
        
        {/* Modern info grid */}
        <div className="info-grid-minimal">
          <div className="grid-item item-1">
            <div className="item-number">01</div>
            <div className="item-content">
              <h4>فئات متعددة</h4>
              <p>مالية، العاب، تسوق</p>
            </div>
          </div>
          <div className="grid-item item-2">
            <div className="item-number">02</div>
            <div className="item-content">
              <h4>توافق عالمي</h4>
              <p>منصات، تطبيقات، مواقع</p>
            </div>
          </div>
          <div className="grid-item item-3">
            <div className="item-number">03</div>
            <div className="item-content">
              <h4>باقات متنوعة</h4>
            </div>
          </div>
        </div>
        
        {/* Elegant CTA button */}
        <div className="elegant-btn-container">
          <button
            className={`elegant-btn ${downloadBtnPressed ? 'elegant-active' : ''}`}
            onClick={handleDownloadClick}
          >
            <span className="btn-bg"></span>
            <span className="btn-content">المزيد</span>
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
        
        {/* Clean icon layout */}
        <div className="clean-icons">
          <div className="icon-group group-shield">
            <div className="icon-circle">
              <Shield size={18} strokeWidth={1.5} />
            </div>
            <span className="icon-text">أمان</span>
          </div>
          <div className="icon-group group-lightning">
            <div className="icon-circle">
              <Zap size={18} strokeWidth={1.5} />
            </div>
            <span className="icon-text">سرعة</span>
          </div>
          <div className="icon-group group-star">
            <div className="icon-circle">
              <Star size={18} strokeWidth={1.5} />
            </div>
            <span className="icon-text">ثقة</span>
          </div>
          <div className="icon-group group-award">
            <div className="icon-circle">
              <Award size={18} strokeWidth={1.5} />
            </div>
            <span className="icon-text">جودة</span>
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
    background: linear-gradient(135deg, #fafafa 0%, #f0f0f0 100%);
    border-radius: 24px;
    position: relative;
    overflow: hidden;
    margin: 0 auto;
    transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
    border: 1px solid rgba(0, 0, 0, 0.08);
    box-shadow: 
      0 10px 25px rgba(0, 0, 0, 0.08),
      0 20px 48px rgba(0, 0, 0, 0.12),
      0 1px 4px rgba(0, 0, 0, 0.08);
  }

  .card:hover {
    transform: translateY(-8px);
    box-shadow: 
      0 20px 40px rgba(0, 0, 0, 0.12),
      0 32px 64px rgba(0, 0, 0, 0.16),
      0 2px 8px rgba(0, 0, 0, 0.12);
  }

  .minimal-header {
    position: absolute;
    top: 40px;
    left: 40px;
    right: 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .title-stack {
    flex: 1;
  }

  .primary-title {
    color: #1a1a1a;
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 4px;
    font-family: 'Tajawal', Arial, sans-serif;
    letter-spacing: -0.5px;
  }

  .secondary-title {
    color: #666;
    font-size: 14px;
    font-weight: 500;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .accent-dot {
    width: 12px;
    height: 12px;
    background: linear-gradient(45deg, #ff6b6b, #ffd93d);
    border-radius: 50%;
    box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
  }

  .clean-divider {
    position: absolute;
    top: 120px;
    left: 40px;
    right: 40px;
    display: flex;
    align-items: center;
    gap: 15px;
  }

  .line-segment {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, #ddd, transparent);
  }

  .center-diamond {
    width: 8px;
    height: 8px;
    background: #333;
    transform: rotate(45deg);
  }

  .info-grid-minimal {
    position: absolute;
    top: 160px;
    left: 40px;
    right: 40px;
    display: flex;
    flex-direction: column;
    gap: 25px;
  }

  .grid-item {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 20px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    opacity: 0;
    transform: translateX(-20px);
  }

  .item-1 { animation: fadeInSlide 0.6s ease-out 1s forwards; }
  .item-2 { animation: fadeInSlide 0.6s ease-out 2s forwards; }
  .item-3 { animation: fadeInSlide 0.6s ease-out 3s forwards; }

  .grid-item:hover {
    transform: translateX(5px);
  }

  .grid-item:last-child {
    border-bottom: none;
  }

  .item-number {
    color: #ff6b6b;
    font-size: 18px;
    font-weight: 800;
    font-family: 'Tajawal', Arial, sans-serif;
    min-width: 30px;
  }

  .item-content h4 {
    color: #333;
    font-size: 16px;
    font-weight: 600;
    margin: 0 0 4px 0;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  .item-content p {
    color: #666;
    font-size: 13px;
    font-weight: 400;
    margin: 0;
    font-family: 'Tajawal', Arial, sans-serif;
    line-height: 1.4;
  }

  .elegant-btn-container {
    position: absolute;
    bottom: 120px;
    left: 50%;
    transform: translateX(-50%);
  }

  .elegant-btn {
    position: relative;
    background: transparent;
    border: 2px solid #333;
    border-radius: 50px;
    padding: 14px 32px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.4s ease;
    font-family: 'Tajawal', Arial, sans-serif;
    color: #333;
    overflow: hidden;
  }

  .btn-bg {
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: #333;
    transition: all 0.4s ease;
    z-index: 1;
  }

  .btn-content {
    position: relative;
    z-index: 2;
    transition: color 0.4s ease;
  }

  .elegant-btn:hover .btn-bg {
    left: 0;
  }

  .elegant-btn:hover .btn-content {
    color: white;
  }

  .elegant-btn.elegant-active {
    border-color: #10b981;
  }

  .elegant-btn.elegant-active .btn-bg {
    background: #10b981;
    left: 0;
  }

  .elegant-btn.elegant-active .btn-content {
    color: white;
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

  .clean-icons {
    position: absolute;
    bottom: 20px;
    left: 40px;
    right: 40px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
  }

  .icon-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    opacity: 0;
    transform: translateY(10px);
    transition: all 0.3s ease;
  }

  .group-shield { animation: iconSlideUp 0.4s ease-out 5s forwards; }
  .group-lightning { animation: iconSlideUp 0.4s ease-out 7s forwards; }
  .group-star { animation: iconSlideUp 0.4s ease-out 9s forwards; }
  .group-award { animation: iconSlideUp 0.4s ease-out 11s forwards; }

  .icon-circle {
    width: 40px;
    height: 40px;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
  }

  .group-shield .icon-circle { color: #10b981; }
  .group-lightning .icon-circle { color: #f59e0b; }
  .group-star .icon-circle { color: #3b82f6; }
  .group-award .icon-circle { color: #ef4444; }

  .icon-group:hover .icon-circle {
    transform: translateY(-4px);
    box-shadow: 
      0 8px 20px rgba(0, 0, 0, 0.12),
      0 0 20px currentColor;
  }

  .icon-text {
    color: #666;
    font-size: 11px;
    font-weight: 500;
    font-family: 'Tajawal', Arial, sans-serif;
    text-align: center;
  }

  @keyframes fadeInSlide {
    0% { opacity: 0; transform: translateX(-20px); }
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

  @keyframes iconSlideUp {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }
`;

export default Card6;