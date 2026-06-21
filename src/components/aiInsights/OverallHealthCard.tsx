import { FiActivity, FiShield, FiCode, FiTrendingUp } from "react-icons/fi";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function OverallHealthCard({ reviews }: Props) {
  const averageScore =
    reviews.length === 0
      ? 0
      : Math.round(
          reviews.reduce((sum, review) => sum + review.qualityScore, 0) /
            reviews.length,
        );

  const security = Math.min(100, averageScore + 5);

  const maintainability = averageScore;

  const performance = Math.min(100, averageScore + 2);
  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl font-bold text-white">
            Overall Health Score
          </h2>

          <p className="mt-2 text-[#696773]">
            AI assessment of repository quality
          </p>
        </div>

        <div
          className="
            h-12 w-12
            rounded-2xl
            bg-[#1C1E22]
            flex items-center justify-center
            text-[#819595]
          "
        >
          <FiActivity size={20} />
        </div>
      </div>

      <div className="grid xl:grid-cols-2 gap-12 items-center">
        {/* Score */}
        <div className="flex justify-center">
          <div
            className="
              h-44
              w-44
              rounded-full
              border-[10px]
              border-[#819595]
              flex items-center justify-center
            "
          >
            <div className="text-center">
              <div className="text-6xl font-bold text-white">{averageScore}</div>

              <div className="mt-1 text-[#696773]">Health Score</div>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#1C1E22] pb-4">
            <div className="flex items-center gap-3">
              <FiShield className="text-green-400" />

              <span className="text-[#B1B6A6]">Security</span>
            </div>

            <span className="text-white font-bold text-2xl">{security}%</span>
          </div>

          <div className="flex items-center justify-between border-b border-[#1C1E22] pb-4">
            <div className="flex items-center gap-3">
              <FiCode className="text-blue-400" />

              <span className="text-[#B1B6A6]">Maintainability</span>
            </div>

            <span className="text-white font-bold text-2xl">{maintainability}%</span>
          </div>

          <div className="flex items-center justify-between pb-4">
            <div className="flex items-center gap-3">
              <FiTrendingUp className="text-[#819595]" />

              <span className="text-[#B1B6A6]">Performance</span>
            </div>

            <span className="text-white font-bold text-2xl">{performance}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OverallHealthCard;
