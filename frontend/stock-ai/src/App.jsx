import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout.jsx";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

import Home from "./pages/Home.jsx";
import StockScreener from "./pages/StockScreener.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import Prediction from "./pages/Prediction.jsx";
import StockDetails from "./pages/StockDetails.jsx";
import Signals from "./pages/Signals.jsx";
import TechnicalAnalysis from "./pages/TechnicalAnalysis.jsx";
import Media from "./pages/Media.jsx";
import Article from "./pages/Article.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Watchlist from "./pages/Watchlist.jsx";
import Settings from "./pages/Settings.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Fundamentals from "./pages/Fundamentals.jsx";
import IpoCalendar from "./pages/IpoCalendar.jsx";
import MarketHeatmap from "./pages/MarketHeatmap.jsx";
import SectorAnalysis from "./pages/SectorAnalysis.jsx";
import BrokerAnalysis from "./pages/BrokerAnalysis.jsx";
import Education from "./pages/Education.jsx";
import Lesson from "./pages/Lesson.jsx";
import AIAnalyst from "./pages/AIAnalyst.jsx";

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/screener" element={<StockScreener />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/signals" element={<Signals />} />
          <Route path="/media" element={<Media />} />
          <Route path="/media/:id" element={<Article />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/fundamentals" element={<Fundamentals />} />
          <Route path="/ipo" element={<IpoCalendar />} />
          <Route path="/heatmap" element={<MarketHeatmap />} />
          <Route path="/sectors" element={<SectorAnalysis />} />
          <Route path="/brokers" element={<BrokerAnalysis />} />
          <Route path="/education" element={<Education />} />
          <Route path="/education/:id" element={<Lesson />} />
          <Route path="/technical" element={<TechnicalAnalysis />} />
          <Route path="/stock-details" element={<StockDetails />} />
          <Route path="/stock-details/:symbol" element={<StockDetails />} />
          <Route path="*" element={<ComingSoon />} />
          <Route path="/ai-analyst" element={<AIAnalyst />} />
        </Route>
      </Route>
    </Routes>
  );
}