import { FiCpu, FiTarget, FiCheckCircle, FiAlertCircle } from "react-icons/fi";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function AIAccuracy({ reviews }: Props) {
  const totalReviews = reviews.length;

  const completedReviews = reviews.filter(
    (review) => review.status === "COMPLETED",
  ).length;

  const cacheHits = reviews.filter((review) => review.cacheHit).length;

  const avgResponseTime =
    totalReviews === 0
      ? 0
      : reviews.reduce((sum, review) => sum + review.responseTimeMs, 0) /
        totalReviews;

  const accuracy =
    totalReviews === 0
      ? 0
      : Math.round((completedReviews / totalReviews) * 100);

  const cacheHitRate =
    totalReviews === 0 ? 0 : Math.round((cacheHits / totalReviews) * 100);

  const avgResponseSeconds = (avgResponseTime / 1000).toFixed(1);
  const metrics = [
    {
      label: "Completion Rate",
      value: `${accuracy}%`,
      icon: <FiCheckCircle />,
      color: "text-emerald-400",
    },
    {
      label: "Cache Hit Rate",
      value: `${cacheHitRate}%`,
      icon: <FiTarget />,
      color: "text-blue-400",
    },
    {
      label: "Avg Response",
      value: `${avgResponseSeconds}s`,
      icon: <FiAlertCircle />,
      color: "text-red-400",
    },
  ];
  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">AI Accuracy</h2>

          <p className="mt-2 text-[#696773]">Model evaluation metrics</p>
        </div>

        <div
          className="
            h-12
            w-12
            rounded-2xl
            bg-[#1C1E22]
            flex items-center justify-center
            text-[#819595]
          "
        >
          <FiCpu size={20} />
        </div>
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left */}
        <div className="flex justify-center">
          <div
            className="
              h-32
              w-32
              rounded-full
              border-[8px]
              border-[#819595]
              flex
              items-center
              justify-center
            "
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-white">{accuracy}</div>

              <div className="mt-1 text-sm text-[#696773]">Accuracy</div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-6">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="
                flex
                items-center
                justify-between
                border-b border-[#1C1E22]
                pb-4
              "
            >
              <div className="flex items-center gap-3">
                <div className={`${metric.color}`}>{metric.icon}</div>

                <span className="text-[#B1B6A6]">{metric.label}</span>
              </div>

              <span className="text-2xl font-bold text-white">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AIAccuracy;
