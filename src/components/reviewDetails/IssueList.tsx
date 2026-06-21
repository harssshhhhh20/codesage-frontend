import {
  FiShield,
  FiAlertTriangle,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";
import type { ReviewDetails } from "../../types/ReviewDetails";

type Props = {
  review: ReviewDetails;
};

function IssueList({ review }: Props) {
  const issues = review.comments.map((comment) => ({
    severity:
      comment.severity.charAt(0) + comment.severity.slice(1).toLowerCase(),
    title: comment.comment,
    file: comment.fileName,
    line: comment.lineNumber,
  }));

  const styles = {
    High: {
      border: "border-l-red-500",
      badge: "bg-red-500/10 text-red-400",
      icon: <FiShield className="text-red-400 text-xl" />,
    },
    Medium: {
      border: "border-l-yellow-500",
      badge: "bg-yellow-500/10 text-yellow-400",
      icon: <FiAlertTriangle className="text-yellow-400 text-xl" />,
    },
    Low: {
      border: "border-l-emerald-500",
      badge: "bg-emerald-500/10 text-emerald-400",
      icon: <FiCheckCircle className="text-emerald-400 text-xl" />,
    },
  };

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-white">Issues Found</h2>

        <div className="px-4 py-2 rounded-2xl bg-[#1C1E22] text-[#B1B6A6]">
          {issues.length} issues
        </div>
      </div>

      {/* Issues */}
      <div className="space-y-4">
        {issues.map((issue, index) => (
          <div
            key={index}
            className={`
              border border-[#1C1E22]
              ${styles[issue.severity as keyof typeof styles].border}
              border-l-4
              rounded-3xl
              p-6
              bg-[#111216]
              transition-all duration-300
              hover:border-[#2A2D33]
            `}
          >
            <div className="flex justify-between items-start">
              {/* Left */}
              <div className="flex gap-4">
                <div className="mt-1">
                  {styles[issue.severity as keyof typeof styles].icon}
                </div>

                <div>
                  <div
                    className={`
                      inline-flex
                      px-3 py-1
                      rounded-xl
                      text-sm
                      mb-3
                      ${styles[issue.severity as keyof typeof styles].badge}
                    `}
                  >
                    {issue.severity}
                  </div>

                  <h3 className="text-2xl font-semibold text-white">
                    {issue.title}
                  </h3>

                  <p className="text-[#696773] mt-2">{issue.file}</p>
                </div>
              </div>

              {/* Line */}
              <div className="px-4 py-3 rounded-2xl bg-[#1C1E22] text-[#B1B6A6]">
                Line {issue.line}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <button className="group mt-8 flex items-center gap-2 text-[#4DA3FF] hover:text-white transition-all">
        View all issues
        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}

export default IssueList;
