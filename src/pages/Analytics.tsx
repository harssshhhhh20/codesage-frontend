import AnalyticsStats from "../components/analytics/AnalyticsStats";
import ReviewTrendChart from "../components/analytics/ReviewTrendChart";
import IssueDistribution from "../components/analytics/IssueDistribution";
import RecentReviews from "../components/analytics/RecentReviews";
import RepositoryPerformance from "../components/analytics/RepositoryPerformance";
import TopProblemFiles from "../components/analytics/TopProblemFiles";
import { useReviews } from "../hooks/useReviews";
import { useRepositories } from "../hooks/useRepositories";

function Analytics() {
  const { data, loading, error } = useReviews();
  const {
    data: repositories,
    loading: repositoriesLoading,
    error: repositoriesError,
  } = useRepositories();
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
        <div className="xl:col-span-8">
          <RepositoryPerformance reviews={data} repositories={repositories} />
        </div>

        <div className="xl:col-span-4">
          <RecentReviews reviews={data} />
        </div>

        <div className="xl:col-span-12">
          <TopProblemFiles />
        </div>
      </div>
    </div>
  );
}

export default Analytics;
