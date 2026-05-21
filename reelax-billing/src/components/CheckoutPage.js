import React from 'react';
import BillingForm from './BillingForm';
import OrderSummary from './OrderSummary';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const handleSave = (data) => {
    console.log('Billing details saved:', data);
    alert('Details saved successfully!');
  };

  return (
    <div className="cp-wrapper">
      <div className="cp-container">
        <button className="cp-back-btn" onClick={() => window.history.back()}>
          ← Back to plans
        </button>

        <h1 className="cp-heading">Review your details</h1>

        <div className="cp-layout">
          <div className="cp-billing-card">
            <h2 className="cp-section-title">Billing Information</h2>
            <BillingForm
              onSave={handleSave}
              onCancel={() => window.history.back()}
            />
          </div>
          <div className="cp-summary-col">
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
