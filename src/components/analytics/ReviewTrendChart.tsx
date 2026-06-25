import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
  repositoryId?: number;
};

function ReviewTrendChart({ reviews, repositoryId }: Props) {
  const filteredReviews = repositoryId
    ? reviews.filter((review) => review.repositoryId === repositoryId)
    : reviews;

  const data = filteredReviews.map((review) => ({
    review: `#${review.id}`,
    score: review.qualityScore,
  }));

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">Review Trend</h2>

        <p className="mt-2 text-[#696773]">Monthly review activity</p>
      </div>

      {/* Chart */}
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="reviewGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#819595" stopOpacity={0.25} />

                <stop offset="100%" stopColor="#819595" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#1C1E22" vertical={false} />

            <XAxis
              dataKey="review"
              stroke="#696773"
              tickLine={false}
              axisLine={false}
              fontSize={12}
            />

            <YAxis
              stroke="#696773"
              tickLine={false}
              axisLine={false}
              fontSize={12}
            />

            <Tooltip
              contentStyle={{
                background: "#141419",
                border: "1px solid #1C1E22",
                borderRadius: "16px",
                color: "white",
              }}
              cursor={{
                stroke: "#2A2D33",
              }}
            />

            <Area
              type="monotone"
              dataKey="score"
              stroke="#819595"
              strokeWidth={3}
              fill="url(#reviewGradient)"
              dot={false}
              activeDot={{
                r: 5,
                fill: "#819595",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ReviewTrendChart;
