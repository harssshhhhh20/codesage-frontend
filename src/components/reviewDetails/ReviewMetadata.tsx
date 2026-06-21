import {
  FiUser,
  FiCalendar,
  FiGitBranch,
  FiHash,
  FiFolder,
} from "react-icons/fi";
import type { ReviewDetails } from "../../types/ReviewDetails";

type Props = {
  review: ReviewDetails;
};

function ReviewMetadata({ review }: Props) {
  const metadata = [
    {
      icon: <FiUser />,
      label: "Model",
      value: review.modelName,
    },
    {
      icon: <FiCalendar />,
      label: "Status",
      value: review.status,
    },
    {
      icon: <FiGitBranch />,
      label: "Cache Hit",
      value: review.cacheHit ? "Yes" : "No",
    },
    {
      icon: <FiHash />,
      label: "Response Time",
      value: `${(review.responseTimeMs / 1000).toFixed(1)} s`,
    },
    {
      icon: <FiFolder />,
      label: "Repository",
      value: review.repositoryName,
    },
  ];

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <h2 className="text-4xl font-bold text-white mb-10">Review Metadata</h2>

      <div className="space-y-8">
        {metadata.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-6"
          >
            {/* Left */}
            <div className="flex items-center gap-5">
              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-[#1C1E22]
                  flex
                  items-center
                  justify-center
                  text-[#819595]
                  text-xl
                  shrink-0
                "
              >
                {item.icon}
              </div>

              <span className="text-[#B1B6A6] text-lg">{item.label}</span>
            </div>

            {/* Right */}
            <span
              className="
                text-white
                font-semibold
                text-lg
                text-right
                max-w-[220px]
                truncate
              "
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReviewMetadata;
