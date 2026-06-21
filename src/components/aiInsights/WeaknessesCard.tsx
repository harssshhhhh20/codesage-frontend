import {
  FiAlertTriangle,
  FiLock,
  FiRefreshCw,
  FiFileText,
} from "react-icons/fi";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function WeaknessesCard({ reviews }: Props) {
  const highIssues = reviews.reduce((sum, review) => sum + review.highCount, 0);

  const mediumIssues = reviews.reduce(
    (sum, review) => sum + review.mediumCount,
    0,
  );

  const weaknesses = [];

  if (highIssues > 0) {
    weaknesses.push({
      title: "Critical Issues Present",
      icon: <FiLock />,
      color: "text-red-400",
    });
  }

  if (mediumIssues > 0) {
    weaknesses.push({
      title: "Maintainability Problems",
      icon: <FiRefreshCw />,
      color: "text-yellow-400",
    });
  }

  weaknesses.push({
    title: "Technical Debt Accumulation",
    icon: <FiFileText />,
    color: "text-orange-400",
  });

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8 h-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Weaknesses</h2>

          <p className="mt-2 text-[#696773]">Areas requiring improvement</p>
        </div>

        <div className="h-12 w-12 rounded-2xl bg-[#1C1E22] flex items-center justify-center text-red-400">
          <FiAlertTriangle size={20} />
        </div>
      </div>

      <div className="space-y-4">
        {weaknesses.map((item, index) => (
          <div
            key={index}
            className="
              bg-[#111216]
              border border-[#1C1E22]
              rounded-2xl
              p-5
            "
          >
            <div className="flex items-center gap-4">
              <div className={`${item.color} text-xl`}>{item.icon}</div>

              <span className="text-white font-medium">{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeaknessesCard;
