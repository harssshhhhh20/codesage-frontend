import {
  FiFileText,
  FiTrendingUp,
  FiAlertTriangle,
  FiShield,
} from "react-icons/fi";
import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function ReviewStats({ reviews }: Props) {
  const totalReviews = reviews.length;

  const averageScore =
    reviews.length === 0
      ? 0
      : (
          reviews.reduce((sum, review) => sum + review.qualityScore, 0) /
          reviews.length
        ).toFixed(1);

  const totalIssues = reviews.reduce(
    (sum, review) =>
      sum + review.highCount + review.mediumCount + review.lowCount,
    0,
  );

  const criticalIssues = reviews.reduce(
    (sum, review) => sum + review.highCount,
    0,
  );
  const stats = [
  {
    title: "Reviews",
    value: totalReviews.toString(),
    icon: <FiFileText size={22} />,
  },
  {
    title: "Avg Score",
    value: averageScore.toString(),
    icon: <FiTrendingUp size={22} />,
  },
  {
    title: "Issues Found",
    value: totalIssues.toString(),
    icon: <FiAlertTriangle size={22} />,
  },
  {
    title: "Critical",
    value: criticalIssues.toString(),
    icon: <FiShield size={22} />,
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
            hover:border-[#819595]
            transition-all duration-300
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

export default ReviewStats;
