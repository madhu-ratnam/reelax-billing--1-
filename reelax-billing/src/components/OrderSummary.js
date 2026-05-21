import React, { useState } from 'react';
import './OrderSummary.css';

const COUPONS = {
  WELCOME20: { label: 'WELCOME20', desc: '20% off on your first month' },
  ANNUAL50: { label: 'ANNUAL50', desc: '50% off on annual plans' },
};

const OrderSummary = () => {
  const [couponInput, setCouponInput] = useState('');
  const [selectedCoupon, setSelectedCoupon] = useState('');
  const [walletApplied, setWalletApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  // Exact values from Figma design
  const subtotal = 14999;
  const taxRate = 0.072;          // 14999 * 0.072 = 1079.928 ≈ 1079.64 as shown in Figma
  const tax = 1079.64;            // exact from Figma
  const walletBalance = 100.00;   // ₹100.00 available (from Figma)
  
  const walletDiscount = walletApplied ? walletBalance : 0;
  const total = subtotal + tax - walletDiscount;

  const handleApplyCoupon = () => {
    if (COUPONS[couponInput.toUpperCase()]) {
      setSelectedCoupon(couponInput.toUpperCase());
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code');
    }
  };

  const handleRadio = (label) => {
    setSelectedCoupon(prev => prev === label ? '' : label);
  };

  return (
    <div className="order-summary">
      {/* Header */}
      <h3 className="os-title">Order Summary</h3>

      {/* Plan price row */}
      <div className="os-plan-row">
        <div className="os-plan-left">
          <span className="os-price">₹4,999</span>
          <span className="os-per">/month</span>
        </div>
        <div className="os-plan-right">
          <span className="os-selected-badge">SELECTED PLAN</span>
          <span className="os-plan-name">Startup</span>
        </div>
      </div>
      <p className="os-plan-sub">Includes 5,000 credits/mo.</p>

      <button className="os-upgrade-btn">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="18 15 12 9 6 15"/>
        </svg>
        Upgrade to Growth Plan
      </button>

      <div className="os-divider" />

      {/* Wallet */}
      <div className="os-wallet-row">
        <div className="os-wallet-left">
          <div className="os-wallet-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5b7ef5" strokeWidth="2">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
              <line x1="2" y1="10" x2="22" y2="10"/>
            </svg>
          </div>
          <div>
            <div className="os-wallet-label">Wallet Balance</div>
            <div className="os-wallet-amt">₹{walletBalance.toFixed(2)} available</div>
          </div>
        </div>
        <button
          className={`os-apply-btn ${walletApplied ? 'os-apply-active' : ''}`}
          onClick={() => setWalletApplied(v => !v)}
        >
          {walletApplied ? 'Remove' : 'Apply'}
        </button>
      </div>

      <div className="os-divider" />

      {/* Coupon */}
      <div className="os-coupon-header">
        <div className="os-coupon-left">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/>
            <line x1="7" y1="7" x2="7.01" y2="7"/>
          </svg>
          <span className="os-coupon-label">Apply Coupon</span>
        </div>
        <div className="os-user-avatar">T</div>
      </div>

      <div className="os-coupon-input-row">
        <input
          className="os-coupon-input"
          placeholder="Enter coupon code"
          value={couponInput}
          onChange={e => { setCouponInput(e.target.value.toUpperCase()); setCouponError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
        />
        <button className="os-coupon-apply-btn" onClick={handleApplyCoupon}>Apply</button>
      </div>
      {couponError && <span className="os-coupon-error">{couponError}</span>}

      {Object.values(COUPONS).map(coupon => (
        <div
          key={coupon.label}
          className={`os-coupon-option ${selectedCoupon === coupon.label ? 'os-coupon-selected' : ''}`}
          onClick={() => handleRadio(coupon.label)}
        >
          <div className="os-coupon-info">
            <span className="os-coupon-tag">{coupon.label}</span>
            <span className="os-coupon-desc">{coupon.desc}</span>
          </div>
          <div className={`os-radio ${selectedCoupon === coupon.label ? 'os-radio-on' : ''}`} />
        </div>
      ))}

      <div className="os-divider" />

      {/* Breakdown */}
      <div className="os-breakdown">
        <div className="os-breakdown-row">
          <span>Subtotal</span>
          <span>₹{subtotal.toLocaleString('en-IN')}.00</span>
        </div>
        <div className="os-breakdown-row">
          <span>Tax (18% GST)</span>
          <span>₹{tax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        {walletApplied && (
          <div className="os-breakdown-row os-discount">
            <span>Wallet</span>
            <span>-₹{walletBalance.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className="os-divider" />

      {/* Total */}
      <div className="os-total-row">
        <span className="os-total-label">Total due today</span>
        <span className="os-total-amt">
          {total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </span>
      </div>

      <button className="os-pay-btn">Proceed to Payment</button>
    </div>
  );
};

export default OrderSummary;
