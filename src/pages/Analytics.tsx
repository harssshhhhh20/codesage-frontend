import AnalyticsStats from "../components/analytics/AnalyticsStats";
import ReviewTrendChart from "../components/analytics/ReviewTrendChart";
import IssueDistribution from "../components/analytics/IssueDistribution";
import WeeklyActivity from "../components/analytics/WeeklyActivity";
import RepositoryPerformance from "../components/analytics/RepositoryPerformance";
import AIAccuracy from "../components/analytics/AIAccuracyCard";
import { useReviews } from "../hooks/useReviews";

function Analytics() {
  const { data, loading, error } = useReviews();
  if (loading) {
    return <div className="p-8 text-[#B1B6A6]">Loading analytics...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-400">{error}</div>;
  }
  return (
    <div className="min-h-screen bg-[#0A0A0B] p-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">Analytics</h1>

        <p className="mt-3 text-lg text-[#696773]">
          Monitor repository health and AI review performance
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8">
        <AnalyticsStats reviews={data} />
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Review Trend */}
        <div className="xl:col-span-8">
          <ReviewTrendChart reviews={data} />
        </div>

        {/* Issue Distribution */}
        <div className="xl:col-span-4">
          <IssueDistribution reviews={data} />
        </div>

        {/* Repository Performance */}
        <div className="xl:col-span-8">
          <RepositoryPerformance reviews={data} />
        </div>

        {/* Weekly Activity */}
        <div className="xl:col-span-4">
          <WeeklyActivity reviews={data} />
        </div>

        {/* AI Accuracy */}
        <div className="xl:col-span-8">
          <AIAccuracy reviews={data} />
        </div>
      </div>
    </div>
  );
}

export default Analytics;
