import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Browse from './pages/Browse';
import MyFundraisers from './pages/MyFundraisers';
import CreateFundraiser from './pages/CreateFundraiser';
import FundraiserDetail from './pages/FundraiserDetail';
import AuthModal from './components/AuthModal';
import { useFundraiserStore } from './store/fundraiserStore';

function App() {
  const { fetchFundraisers } = useFundraiserStore();

  useEffect(() => {
    fetchFundraisers();
  }, [fetchFundraisers]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/my-fundraisers" element={<MyFundraisers />} />
            <Route path="/create" element={<CreateFundraiser />} />
            <Route path="/fundraiser/:id" element={<FundraiserDetail />} />
          </Routes>
        </main>
        <Footer />
        <AuthModal />
      </div>
    </Router>
  );
}

export default App;