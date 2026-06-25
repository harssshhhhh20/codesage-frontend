import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function CommonIssuesChart({ reviews }: Props) {
  const issueMap = new Map<string, number>();
  const noData = reviews.length === 0;

  reviews.forEach((review) => {
    const summary = review.summary.toLowerCase();

    if (summary.includes("security") || summary.includes("secret")) {
      issueMap.set(
        "Security Issues",
        (issueMap.get("Security Issues") || 0) + 1,
      );
    }

    if (summary.includes("validation")) {
      issueMap.set(
        "Validation Problems",
        (issueMap.get("Validation Problems") || 0) + 1,
      );
    }

    if (summary.includes("performance")) {
      issueMap.set(
        "Performance Issues",
        (issueMap.get("Performance Issues") || 0) + 1,
      );
    }

    if (summary.includes("logic")) {
      issueMap.set("Logic Errors", (issueMap.get("Logic Errors") || 0) + 1);
    }

    if (summary.includes("consistency")) {
      issueMap.set(
        "Consistency Problems",
        (issueMap.get("Consistency Problems") || 0) + 1,
      );
    }
  });
  const data = Array.from(issueMap.entries())
    .map(([issue, count]) => ({
      issue,
      count,
    }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">Most Common Issues</h2>

        <p className="mt-2 text-[#696773]">
          {noData
            ? "No review data available"
            : "Frequent problems detected across repositories"}
        </p>
      </div>

      {/* Chart */}
      {noData ? (
        <div className="h-[320px] flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg text-[#696773]">No issues detected yet</div>

            <p className="text-[#4F5560] mt-2">
              Charts will appear after reviews are generated.
            </p>
          </div>
        </div>
      ) : (
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{
                top: 0,
                right: 20,
                left: 20,
                bottom: 0,
              }}
            >
              ...
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default CommonIssuesChart;
