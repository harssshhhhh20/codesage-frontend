import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
  repositoryId?: number;
};

function RecentReviews({ reviews, repositoryId }: Props) {
  const filteredReviews = repositoryId
    ? reviews.filter((review) => review.repositoryId === repositoryId)
    : reviews;

  const recentReviews = [...filteredReviews]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8 h-full">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">Recent Reviews</h2>

        <p className="mt-2 text-[#696773]">Latest AI reviews</p>
      </div>

      {/* Activity */}
      <div className="space-y-5">
        {recentReviews.map((review) => (
          <div
            key={review.id}
            className="
        bg-[#1C1E22]
        rounded-2xl
        p-4
        border border-transparent
        hover:border-[#819595]
        transition-all
      "
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-white font-semibold">
                  Review #{review.id}
                </h3>

                <p className="text-sm text-[#696773] mt-1">
                  {review.prNumber ? `PR #${review.prNumber}` : "Legacy Review"}
                  {" • "}
                  {review.status}
                </p>

                <p className="text-xs text-[#696773] mt-1">
                  {review.repositoryName}
                </p>
              </div>

              <div
                className="
            px-3 py-1
            rounded-xl
            bg-[#141419]
            text-[#819595]
            font-bold
          "
              >
                {review.qualityScore}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentReviews;
