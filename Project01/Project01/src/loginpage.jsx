// // // src/App// src/LoginPage.jsx


import React, { useState } from 'react';
// import { initializeApp } from 'firebase/app';
// import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';

import { useNavigate } from 'react-router-dom';

// 🔥 Firebase Configuration
// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_AUTH_DOMAIN",
//   projectId: "YOUR_PROJECT_ID",
//   appId: "YOUR_APP_ID"
// };

// // ✅ Initialize Firebase (only once)
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);

const LoginPage = () => {
    const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    console.log(email)
    // try {
    //   await signInWithEmailAndPassword(auth, email, password);
    //   setSuccess('Login successful!');
    // } catch (err) {
    //   setError(err.message);
    // }


    //  if (email && password) {
    //   // ✅ Simulate login success
    //   setError('');
    //   navigate('/donatepage'); // ✅ Redirect to DonatePage
    // } else {
    //   setError('Please enter email and password');
    // }
  };

  const goToRegister = () => {
    navigate('/registerpage');
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-lg w-80">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-4">{success}</p>}

        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 mb-4 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 mb-6 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>

         <p className="mt-4 text-center text-sm">
          Don't have an account?{' '}
          <button
            type="button"
            className="text-blue-600 hover:underline"
            onClick={goToRegister}
          >
            Sign up
          </button>
        </p>


      </form>
    </div>
  );
};

export default LoginPage;
