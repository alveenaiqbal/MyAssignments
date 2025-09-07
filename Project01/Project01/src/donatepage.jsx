// src/DonatePage.jsx
import React, { useState } from 'react';

const DonatePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    bloodGroup: '',
    phone: '',
    email: '',
    address: '',
    lastDonation: '',
    healthy: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here, you could connect to Firebase or log data
    console.log('Donor Info:', formData);
    setSubmitted(true);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-red-600">Blood Donation Form</h2>

        {submitted && (
          <p className="text-green-600 mb-4 text-center">Thank you for registering to donate blood!</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="border rounded px-4 py-2"
            required
          />

          <input
            name="age"
            type="number"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            className="border rounded px-4 py-2"
            required
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="border rounded px-4 py-2"
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <select
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            className="border rounded px-4 py-2"
            required
          >
            <option value="">Select Blood Group</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border rounded px-4 py-2"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded px-4 py-2"
          />

          <input
            name="lastDonation"
            type="date"
            placeholder="Last Donation Date"
            value={formData.lastDonation}
            onChange={handleChange}
            className="border rounded px-4 py-2"
          />

          <select
            name="healthy"
            value={formData.healthy}
            onChange={handleChange}
            className="border rounded px-4 py-2"
            required
          >
            <option value="">Are you healthy?</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          className="border rounded px-4 py-2 mt-4 w-full"
          required
        />

        <button
          type="submit"
          className="mt-6 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default DonatePage;
