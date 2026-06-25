import {
  FiFolder,
  FiCheckCircle,
  FiFileText,
  FiTrendingUp,
} from "react-icons/fi";
import { useRepositories } from "../../hooks/useRepositories";
import { useReviews } from "../../hooks/useReviews";

function RepositoryStats() {
  const { data, loading, error } = useRepositories();
  const {
    data: reviews,
    loading: reviewsLoading,
    error: reviewsError,
  } = useReviews();
  if (loading || reviewsLoading) {
    return (
      <div className="text-[#B1B6A6] mb-8">Loading repository stats...</div>
    );
  }

  if (error || reviewsError) {
    return <div className="text-red-400 mb-8">{error || reviewsError}</div>;
  }
  const totalReviews = reviews.length;

  const averageScore =
    reviews.length === 0
      ? "0"
      : (
          reviews.reduce((sum, review) => sum + review.qualityScore, 0) /
          reviews.length
        ).toFixed(1);
  const stats = [
    {
      title: "Repositories",
      value: data.length.toString(),
      icon: <FiFolder size={22} />,
    },
    {
      title: "Active Repos",
      value: data.length.toString(),
      icon: <FiCheckCircle size={22} />,
    },
    {
      title: "Reviews",
      value: totalReviews.toString(),
      icon: <FiFileText size={22} />,
    },
    {
      title: "Avg Score",
      value: averageScore,
      icon: <FiTrendingUp size={22} />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="
            bg-[#141419]
            border border-[#1C1E22]
            rounded-3xl
            p-6
            flex items-center justify-between
            transition-all duration-300
            hover:border-[#819595]
          "
        >
          <div>
            <p className="text-[#696773] text-sm">{stat.title}</p>

            <h2 className="text-4xl font-bold text-white mt-3">{stat.value}</h2>
          </div>

          <div
            className="
              h-14 w-14
              rounded-2xl
              bg-[#1C1E22]
              text-[#819595]
              flex items-center justify-center
            "
          >
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
}

export default RepositoryStats;
