




// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './loginpage';
import Registerpage from './registerpage';
import DonatePage from './donatepage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
         <Route path="/registerpage" element={<Registerpage />} />
          <Route path="/donatepage" element={<DonatePage />} />
      </Routes>
    </Router>
  );
}

export default App;

