import {
  FiDatabase,
  FiRefreshCw,
  FiCode,
} from "react-icons/fi";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function TechnicalDebtCard({
  reviews,
}: Props) {
  const mediumIssues = reviews.reduce(
  (sum, review) =>
    sum + review.mediumCount,
  0
);

const highIssues = reviews.reduce(
  (sum, review) =>
    sum + review.highCount,
  0
);

const averageScore =
  reviews.length === 0
    ? 0
    : Math.round(
        reviews.reduce(
          (sum, review) =>
            sum + review.qualityScore,
          0
        ) / reviews.length
      );

const debtScore = Math.max(
  0,
  100 - averageScore
);

const debtItems = [
  {
    title: "Critical Issues",
    value: `${highIssues}`,
    icon: <FiRefreshCw />,
  },
  {
    title: "Maintainability Issues",
    value: `${mediumIssues}`,
    icon: <FiCode />,
  },
  {
    title: "Quality Score",
    value: `${averageScore}`,
    icon: <FiDatabase />,
  },
];

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8 h-full">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">
          Technical Debt
        </h2>

        <p className="mt-2 text-[#696773]">
          Maintainability indicators
        </p>
      </div>

      <div className="flex justify-center mb-10">
        <div
          className="
            h-32 w-32
            rounded-full
            border-[8px]
            border-yellow-400
            flex items-center justify-center
          "
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-white">
              {debtScore}%
            </div>

            <div className="text-sm text-[#696773] mt-1">
              Debt Score
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {debtItems.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between border-b border-[#1C1E22] pb-4"
          >
            <div className="flex items-center gap-3">
              <div className="text-[#819595]">
                {item.icon}
              </div>

              <span className="text-[#B1B6A6]">
                {item.title}
              </span>
            </div>

            <span className="text-white font-bold text-xl">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TechnicalDebtCard;