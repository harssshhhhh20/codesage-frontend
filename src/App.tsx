import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/navbar/Sidebar";

import Dashboard from "./pages/Dashboard";
import Repositories from "./pages/Repositories";
import Reviews from "./pages/Reviews";
import Analytics from "./pages/Analytics";
import AIInsights from "./pages/AIInsights";
import Settings from "./pages/Settings";
import ReviewDetails from "./pages/ReviewDetails";

function App() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/repositories" element={<Repositories />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/ai-insights" element={<AIInsights />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/reviews/:id" element={<ReviewDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;