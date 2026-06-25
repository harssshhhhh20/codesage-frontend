import {
  ResponsiveContainer,
  LineChart,
  Line,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useQualityTrends } from "../../hooks/useQualityTrends";

type Props = {
  repositoryId?: number;
};

function QualityTrendCard({ repositoryId }: Props) {
  if (!repositoryId) {
    return (
      <div className="h-full flex items-center justify-center text-[#B1B6A6]">
        No repositories connected
      </div>
    );
  }

  const { data, loading, error } = useQualityTrends(repositoryId);
  const chartData = data.map((item) => ({
    review: item.reviewId.toString(),
    score: item.qualityScore,
  }));
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-[#B1B6A6]">
        Loading trend...
      </div>
    );
  }
  if (error) {
    return (
      <div className="h-full flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[#B1B6A6] text-sm">Quality</p>

          <h2 className="text-3xl font-semibold text-white mt-2">
            Quality Trend
          </h2>
        </div>

        <div className="text-right">
          <h1 className="text-6xl font-bold text-white">
            {chartData.length
              ? Math.round(
                  chartData.reduce((sum, item) => sum + item.score, 0) /
                    chartData.length,
                )
              : 0}
          </h1>

          <p className="text-[#B1B6A6]">Average Score</p>
        </div>
      </div>

      <div className="flex-1 mt-8">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid stroke="#1C1E22" vertical={false} />

            <Tooltip
              contentStyle={{
                backgroundColor: "#16181D",
                border: "1px solid #363946",
                borderRadius: "16px",
                color: "#FFFFFF",
              }}
              labelStyle={{
                color: "#B1B6A6",
              }}
            />

            <Line
              type="monotone"
              dataKey="score"
              stroke="#819595"
              strokeWidth={4}
              dot={false}
              activeDot={{
                r: 6,
                fill: "#819595",
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="pt-6 border-t border-[#1C1E22]">
        <p className="text-[#B1B6A6] text-sm">Last 30 reviews</p>
      </div>
    </div>
  );
}

export default QualityTrendCard;
