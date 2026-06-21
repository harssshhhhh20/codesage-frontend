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
          Frequent problems detected across repositories
        </p>
      </div>

      {/* Chart */}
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
            <CartesianGrid stroke="#1C1E22" horizontal={false} />

            <XAxis
              type="number"
              stroke="#696773"
              tickLine={false}
              axisLine={false}
              fontSize={12}
            />

            <YAxis
              type="category"
              dataKey="issue"
              stroke="#696773"
              tickLine={false}
              axisLine={false}
              width={150}
              fontSize={12}
            />

            <Tooltip
              cursor={{
                fill: "#1C1E22",
              }}
              contentStyle={{
                background: "#141419",
                border: "1px solid #1C1E22",
                borderRadius: "16px",
                color: "white",
              }}
            />

            <Bar dataKey="count" fill="#819595" radius={[0, 12, 12, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default CommonIssuesChart;
