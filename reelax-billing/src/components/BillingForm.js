import React, { useState } from 'react';
import './BillingForm.css';

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi'
];

const CITIES = {
  'Andhra Pradesh': ['Vijayawada','Visakhapatnam','Tirupati','Guntur','Nellore'],
  'Karnataka': ['Bangalore','Mysore','Hubli','Mangalore','Belgaum'],
  'Maharashtra': ['Mumbai','Pune','Nagpur','Nashik','Aurangabad'],
  'Tamil Nadu': ['Chennai','Coimbatore','Madurai','Salem','Tiruchirappalli'],
  'Telangana': ['Hyderabad','Warangal','Karimnagar','Nizamabad'],
  'Delhi': ['New Delhi','North Delhi','South Delhi','East Delhi','West Delhi'],
  'default': ['Select city']
};

const BillingForm = ({ onSave, onCancel }) => {
  const [form, setForm] = useState({
    companyName: '', email: '', gstNumber: '', panNumber: '',
    premiseHouseNo: '', street: '', state: '', city: '',
    country: 'India', pinCode: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const cities = form.state ? (CITIES[form.state] || CITIES['default']) : [];

  return (
    <form className="billing-form" onSubmit={(e) => { e.preventDefault(); onSave && onSave(form); }}>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Company Name</label>
          <input name="companyName" value={form.companyName} onChange={handleChange}
            placeholder="abbigail" className="form-input" />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange}
            placeholder="abbigail.pandev@getreelax.com" className="form-input" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">GST Number <span className="optional">(Optional)</span></label>
          <input name="gstNumber" value={form.gstNumber} onChange={handleChange}
            placeholder="GST Number" className="form-input" />
        </div>
        <div className="form-group">
          <label className="form-label">PAN Number <span className="optional">(Optional)</span></label>
          <input name="panNumber" value={form.panNumber} onChange={handleChange}
            placeholder="PAN Number" className="form-input" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Premise/House no.</label>
          <input name="premiseHouseNo" value={form.premiseHouseNo} onChange={handleChange}
            placeholder="Premise/House no." className="form-input" />
        </div>
        <div className="form-group">
          <label className="form-label">Street</label>
          <input name="street" value={form.street} onChange={handleChange}
            placeholder="Street" className="form-input" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">State</label>
          <div className="select-wrapper">
            <select name="state" value={form.state} onChange={handleChange} className="form-input form-select">
              <option value="">Select state</option>
              {STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <span className="select-arrow">▾</span>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">City</label>
          <div className="select-wrapper">
            <select name="city" value={form.city} onChange={handleChange} className="form-input form-select">
              <option value="">Select city</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className="select-arrow">▾</span>
          </div>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Country</label>
          <input name="country" value={form.country} onChange={handleChange}
            placeholder="India" className="form-input" />
        </div>
        <div className="form-group">
          <label className="form-label">Pin Code</label>
          <input name="pinCode" value={form.pinCode} onChange={handleChange}
            placeholder="Pincode" className="form-input" />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn-save">Save Details</button>
      </div>
    </form>
  );
};

export default BillingForm;
