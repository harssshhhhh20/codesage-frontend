import { useParams } from "react-router-dom";
import { useRepositories } from "../hooks/useRepositories";
import { useRepositoryReviews } from "../hooks/useRepositoryReview";
import ReviewTrendChart from "../components/analytics/ReviewTrendChart";
import IssueDistribution from "../components/analytics/IssueDistribution";
import RecentReviews from "../components/analytics/RecentReviews";
import TopProblemFiles from "../components/analytics/TopProblemFiles";
import AnalyticsStats from "../components/analytics/AnalyticsStats";
import { useRepositorySummary } from "../hooks/useRepositorySummary";

function RepositoryAnalytics() {
  const { id } = useParams();
  const {
    data: repositories,
    loading: repositoriesLoading,
    error: repositoriesError,
  } = useRepositories();

  const {
    data: reviews,
    loading: reviewsLoading,
    error: reviewsError,
  } = useRepositoryReviews(Number(id));

  const {
    data: summary,
    loading: summaryLoading,
    error: summaryError,
  } = useRepositorySummary(Number(id));

  const repository = repositories.find((repo) => repo.id === Number(id));

  const avgScore =
    reviews.length === 0
      ? 0
      : Math.round(
          reviews.reduce((sum, review) => sum + review.qualityScore, 0) /
            reviews.length,
        );

  const lastReview =
    reviews.length > 0
      ? reviews.reduce((latest, current) =>
          current.id > latest.id ? current : latest,
        )
      : null;
  if (repositoriesLoading || reviewsLoading || summaryLoading) {
    return (
      <div className="p-8 text-[#B1B6A6]">Loading repository analytics...</div>
    );
  }

  if (repositoriesError || reviewsError || summaryError) {
    return <div className="p-8 text-red-400">Failed to load analytics</div>;
  }
  if (reviews.length === 0) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] p-8">
        <h1 className="text-5xl font-bold text-white">{repository?.name}</h1>

        <p className="mt-4 text-[#696773]">Repository Analytics</p>

        <div
          className="
          mt-16
          bg-[#141419]
          border border-[#1C1E22]
          rounded-3xl
          p-12
          text-center
        "
        >
          <h2 className="text-3xl font-bold text-white">
            No analytics available
          </h2>

          <p className="mt-4 text-[#696773]">
            Create a pull request to start generating analytics.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0B] p-8">
      <h1 className="text-5xl font-bold text-white">{repository?.name}</h1>

      <p className="mt-4 text-[#696773]">
        {reviews.length} Reviews
        {" • "}
        Avg Score {avgScore}
        {" • "}
        Latest Review #{lastReview?.id}
      </p>
      <div className="mt-10">
        <AnalyticsStats reviews={reviews} summary={summary} />
      </div>
      <div className="mt-12 grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8">
          <ReviewTrendChart reviews={reviews} repositoryId={Number(id)} />
        </div>

        <div className="xl:col-span-4">
          <IssueDistribution reviews={reviews} repositoryId={Number(id)} />
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-4">
          <RecentReviews reviews={reviews} repositoryId={Number(id)} />
        </div>

        <div className="xl:col-span-8">
          <TopProblemFiles repositoryId={Number(id)} />
        </div>
      </div>
    </div>
  );
}

export default RepositoryAnalytics;
