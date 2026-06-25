import {
  FiFileText,
  FiAlertTriangle,
  FiFolder,
  FiTrendingUp,
} from "react-icons/fi";
import type { Review } from "../../types/Review";
import type { Analytics } from "../../types/Analytics";

type Props = {
  reviews?: Review[];
  summary?: Analytics | null;
};

function AnalyticsStats({ reviews = [], summary }: Props) {
  const totalReviews = summary ? summary.totalReviews : reviews.length;

  const totalIssues = reviews.reduce(
    (sum, review) =>
      sum + review.highCount + review.mediumCount + review.lowCount,
    0,
  );

  const averageScore = summary
    ? (reviews.length === 0
        ? 0
        : reviews.reduce((sum, review) => sum + review.qualityScore, 0) /
          reviews.length
      ).toFixed(1)
    : (reviews.length === 0
        ? 0
        : reviews.reduce((sum, review) => sum + review.qualityScore, 0) /
          reviews.length
      ).toFixed(1);

  const repositories = summary
    ? 1
    : new Set(reviews.map((review) => review.repositoryName)).size;
  const stats = [
    {
      title: "Reviews",
      value: totalReviews.toString(),
      icon: <FiFileText />,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "Issues",
      value: totalIssues.toString(),
      icon: <FiAlertTriangle />,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
    {
      title: "Repositories",
      value: repositories.toString(),
      icon: <FiFolder />,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Average Score",
      value: averageScore,
      icon: <FiTrendingUp />,
      color: "text-[#819595]",
      bg: "bg-[#819595]/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="
            bg-[#141419]
            border border-[#1C1E22]
            rounded-3xl
            p-6
            transition-all duration-300
            hover:border-[#2A2D33]
          "
        >
          <div className="flex items-start justify-between">
            {/* Left */}
            <div>
              <p className="text-sm text-[#696773]">{stat.title}</p>

              <h2 className="mt-4 text-4xl font-bold text-white">
                {stat.value}
              </h2>
            </div>

            {/* Icon */}
            <div
              className={`
                h-12
                w-12
                rounded-2xl
                flex
                items-center
                justify-center
                text-xl
                ${stat.color}
                ${stat.bg}
              `}
            >
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AnalyticsStats;
