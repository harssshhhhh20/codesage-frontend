import { FiShield, FiLock, FiAlertTriangle, FiPackage } from "react-icons/fi";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function SecurityInsights({ reviews }: Props) {
  const criticalIssues = reviews.reduce(
    (sum, review) => sum + review.highCount,
    0,
  );

  const mediumIssues = reviews.reduce(
    (sum, review) => sum + review.mediumCount,
    0,
  );

  const averageScore =
    reviews.length === 0
      ? 0
      : Math.round(
          reviews.reduce((sum, review) => sum + review.qualityScore, 0) /
            reviews.length,
        );

  const noData = reviews.length === 0;

  const risks = [
    {
      title: "Critical Issues",
      value: noData ? "--" : criticalIssues.toString(),
      icon: <FiAlertTriangle />,
      color: "text-red-400",
    },
    {
      title: "Medium Issues",
      value: noData ? "--" : mediumIssues.toString(),
      icon: <FiLock />,
      color: "text-orange-400",
    },
    {
      title: "Security Score",
      value: noData ? "--" : `${Math.min(100, averageScore + 5)}%`,
      icon: <FiPackage />,
      color: "text-yellow-400",
    },
  ];

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Security Insights</h2>

          <p className="mt-2 text-[#696773]">
            {noData
              ? "No reviews available"
              : "Threat analysis across repositories"}
          </p>
        </div>

        <div
          className="
            h-12 w-12
            rounded-2xl
            bg-[#1C1E22]
            flex items-center justify-center
            text-green-400
          "
        >
          <FiShield size={20} />
        </div>
      </div>

      <div className="space-y-4">
        {risks.map((risk) => (
          <div
            key={risk.title}
            className="
              bg-[#111216]
              border border-[#1C1E22]
              rounded-2xl
              p-5
              flex items-center justify-between
            "
          >
            <div className="flex items-center gap-4">
              <div className={`${risk.color} text-xl`}>{risk.icon}</div>

              <span className="text-[#B1B6A6]">{risk.title}</span>
            </div>

            <span className="text-2xl font-bold text-white">{risk.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SecurityInsights;
