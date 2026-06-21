import { FiCheckCircle, FiShield, FiCode, FiZap } from "react-icons/fi";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function StrengthsCard({ reviews }: Props) {
  const averageScore =
    reviews.length === 0
      ? 0
      : reviews.reduce((sum, review) => sum + review.qualityScore, 0) /
        reviews.length;

  const strengths = [];

  if (averageScore >= 80) {
    strengths.push({
      title: "High Quality Code",
      icon: <FiCode />,
      color: "text-blue-400",
    });
  }

  strengths.push({
    title: "AI Review Coverage",
    icon: <FiShield />,
    color: "text-green-400",
  });

  strengths.push({
    title: "Consistent Review Pipeline",
    icon: <FiZap />,
    color: "text-yellow-400",
  });

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8 h-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Strengths</h2>

          <p className="mt-2 text-[#696773]">
            Positive insights detected by AI
          </p>
        </div>

        <div className="h-12 w-12 rounded-2xl bg-[#1C1E22] flex items-center justify-center text-green-400">
          <FiCheckCircle size={20} />
        </div>
      </div>

      <div className="space-y-4">
        {strengths.map((item, index) => (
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

export default StrengthsCard;
