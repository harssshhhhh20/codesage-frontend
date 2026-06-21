import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
};

function WeeklyActivity({ reviews }: Props) {
  const activity = [
    {
      day: "0-20",
      reviews: reviews.filter((review) => review.qualityScore <= 20).length,
    },
    {
      day: "21-40",
      reviews: reviews.filter(
        (review) => review.qualityScore > 20 && review.qualityScore <= 40,
      ).length,
    },
    {
      day: "41-60",
      reviews: reviews.filter(
        (review) => review.qualityScore > 40 && review.qualityScore <= 60,
      ).length,
    },
    {
      day: "61-80",
      reviews: reviews.filter(
        (review) => review.qualityScore > 60 && review.qualityScore <= 80,
      ).length,
    },
    {
      day: "81-100",
      reviews: reviews.filter((review) => review.qualityScore > 80).length,
    },
  ];

  const maxReviews = Math.max(...activity.map((item) => item.reviews));

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8 h-full">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">Weekly Activity</h2>

        <p className="mt-2 text-[#696773]">Reviews completed this week</p>
      </div>

      {/* Activity */}
      <div className="space-y-4">
        {activity.map((item) => (
          <div key={item.day} className="flex items-center gap-4">
            {/* Day */}
            <div className="w-10 text-sm text-[#B1B6A6]">{item.day}</div>

            {/* Bar */}
            <div className="flex-1 h-3 rounded-full bg-[#1C1E22] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#819595] transition-all duration-500"
                style={{
                  width: `${(item.reviews / maxReviews) * 100}%`,
                }}
              />
            </div>

            {/* Value */}
            <div className="w-8 text-right text-sm font-semibold text-white">
              {item.reviews}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeeklyActivity;
