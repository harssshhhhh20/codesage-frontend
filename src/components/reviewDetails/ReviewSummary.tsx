import {
  FiCode,
  FiCpu,
  FiGitBranch,
  FiShield,
  FiAlertTriangle,
  FiCheckCircle,
} from "react-icons/fi";
import type { ReviewDetails } from "../../types/ReviewDetails";

type Props = {
  review: ReviewDetails;
};

function ReviewSummary({ review }: Props) {
  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl overflow-hidden">
      {/* Top */}
      <div className="p-8">
        {/* Title */}
        <h1 className="text-4xl font-bold text-white leading-tight">
          Review #{review.id}
        </h1>

        <p className="text-[#696773] mt-4 text-lg">{review.repositoryName}</p>

        {/* Tags + Score */}
        <div className="flex justify-between items-center gap-6 mt-8">
          {/* Tags */}
          <div className="flex gap-3 flex-wrap">
            <div className="px-4 py-2 rounded-2xl bg-orange-500/10 text-orange-400 text-sm flex items-center gap-2">
              <FiCode />
              Java
            </div>

            <div className="px-4 py-2 rounded-2xl bg-green-500/10 text-green-400 text-sm flex items-center gap-2">
              <FiCpu />
              Spring Boot
            </div>

            <div className="px-4 py-2 rounded-2xl bg-blue-500/10 text-blue-400 text-sm flex items-center gap-2">
              <FiGitBranch />
              Review #{review.id}
            </div>
          </div>

          {/* Score */}
          <div className="bg-[#1A1C22] rounded-3xl p-5 w-44 shrink-0">
            <p className="text-[#696773] text-center text-sm">Review Score</p>

            <div className="flex justify-center mt-4">
              <div
                className="
                h-28
                w-28
                rounded-full
                border-[8px]
                border-[#9AB0AB]
                flex
                flex-col
                items-center
                justify-center
              "
              >
                <div className="text-5xl font-bold text-white">{review.qualityScore}</div>

                <div className="text-[#696773] text-sm mt-1">/10</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#1C1E22] grid grid-cols-3">
        {/* High */}
        <div className="py-6 flex flex-col items-center border-r border-[#1C1E22]">
          <FiShield className="text-red-400 text-3xl mb-4" />

          <div className="text-5xl font-bold text-white">{review.highCount}</div>

          <div className="text-[#B1B6A6] mt-2 text-base">High</div>
        </div>

        {/* Medium */}
        <div className="py-6 flex flex-col items-center border-r border-[#1C1E22]">
          <FiAlertTriangle className="text-yellow-400 text-3xl mb-4" />

          <div className="text-5xl font-bold text-white">{review.mediumCount}</div>

          <div className="text-[#B1B6A6] mt-2 text-base">Medium</div>
        </div>

        {/* Low */}
        <div className="py-6 flex flex-col items-center">
          <FiCheckCircle className="text-green-400 text-3xl mb-4" />

          <div className="text-5xl font-bold text-white">{review.lowCount}</div>

          <div className="text-[#B1B6A6] mt-2 text-base">Low</div>
        </div>
      </div>
    </div>
  );
}

export default ReviewSummary;
