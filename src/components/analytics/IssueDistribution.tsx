import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
  repositoryId?: number;
};

function IssueDistribution({ reviews, repositoryId }: Props) {
  const filteredReviews = repositoryId
    ? reviews.filter((review) => review.repositoryId === repositoryId)
    : reviews;
  const highCount = filteredReviews.reduce(
    (sum, review) => sum + review.highCount,
    0,
  );

  const mediumCount = filteredReviews.reduce(
    (sum, review) => sum + review.mediumCount,
    0,
  );

  const lowCount = filteredReviews.reduce(
    (sum, review) => sum + review.lowCount,
    0,
  );

  const data = [
    {
      name: "High",
      value: highCount,
      color: "#F87171",
    },
    {
      name: "Medium",
      value: mediumCount,
      color: "#FBBF24",
    },
    {
      name: "Low",
      value: lowCount,
      color: "#34D399",
    },
  ];

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8 h-full">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white">Issue Distribution</h2>

        <p className="mt-2 text-[#696773]">Severity breakdown</p>
      </div>

      {/* Donut */}
      <div className="h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={50}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                background: "#141419",
                border: "1px solid #1C1E22",
                borderRadius: "16px",
                color: "white",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="space-y-4 mt-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-[#B1B6A6] text-sm">{item.name}</span>
            </div>

            <span className="text-lg font-semibold text-white">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default IssueDistribution;
