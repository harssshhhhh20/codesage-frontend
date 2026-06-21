import React from "react";
import OverallHealthCard from "../components/aiInsights/OverallHealthCard";
import StrengthsCard from "../components/aiInsights/StrengthsCard";
import WeaknessesCard from "../components/aiInsights/WeaknessesCard";
import CommonIssuesChart from "../components/aiInsights/CommonIssuesChart";
import SecurityInsights from "../components/aiInsights/SecurityInsights";
import TechnicalDebtCard from "../components/aiInsights/TechnicalDebtCard";
import AIRecommendations from "../components/aiInsights/AIRecommendations";
import { useReviews } from "../hooks/useReviews";

function AIInsights() {
  const { data, loading, error } = useReviews();
  if (loading) {
    return <div className="p-8 text-[#B1B6A6]">Loading AI Insights...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-400">{error}</div>;
  }
  return (
    <div className="space-y-8 bg-black p-8">
      <OverallHealthCard reviews = {data} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <StrengthsCard reviews = {data} />
        <WeaknessesCard reviews = {data} />
      </div>

      <CommonIssuesChart reviews = {data} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <SecurityInsights reviews = {data} />
        <TechnicalDebtCard reviews = {data} />
      </div>

      <AIRecommendations reviews = {data} />
    </div>
  );
}

export default AIInsights;
