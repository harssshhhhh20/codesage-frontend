import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useReviews } from "../../hooks/useReviews";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
  searchTerm: string;
  activeFilter: string;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
};

function ReviewCard({
  reviews,
  searchTerm,
  activeFilter,
  currentPage,
  setCurrentPage,
}: Props) {
  const navigate = useNavigate();
  const sortedReviews = [...reviews].sort((a, b) => b.id - a.id);
  const filteredReviews = sortedReviews.filter((review) => {
    const matchesSearch =
      review.repositoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.summary.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      activeFilter === "All" || review.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const reviewsPerPage = 5;

  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);

  const startIndex = (currentPage - 1) * reviewsPerPage;

  const paginatedReviews = filteredReviews.slice(
    startIndex,
    startIndex + reviewsPerPage,
  );

  return (
    <>
      <div className="space-y-6">
        {paginatedReviews.length === 0 ? (
          <div className="text-center py-16 text-[#696773]">
            No reviews found.
          </div>
        ) : (
          paginatedReviews.map((review) => (
            <div
              key={review.id}
              className="
            bg-[#141419]
            border border-[#1C1E22]
            rounded-3xl
            p-8
            transition-all duration-300
            hover:-translate-y-1
            hover:border-[#819595]
          "
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-white">
                    Review #{review.id}
                  </h2>
                  <p className="mt-2 text-[#696773]">
                    {review.prNumber
                      ? `For PR #${review.prNumber}`
                      : "Legacy Review"}
                    {" • "}
                    {review.status}
                    {" • "}
                    {review.repositoryName}
                  </p>
                  <div className="mt-2 flex gap-2 text-sm text-[#696773]">
                    <span>{Math.round(review.responseTimeMs / 1000)}s</span>
                    <span>•</span>
                    <span>
                      {review.cacheHit ? "Cache Hit" : "AI Generated"}
                    </span>
                  </div>
                </div>

                <div
                  className="
                px-5 py-2
                rounded-2xl
                bg-[#1C1E22]
                text-[#819595]
                font-bold
              "
                >
                  {review.qualityScore}
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <span className="px-4 py-2 rounded-full bg-red-500/20 text-red-400">
                  High {review.highCount}
                </span>

                <span className="px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-400">
                  Medium {review.mediumCount}
                </span>

                <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-400">
                  Low {review.lowCount}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <p
                  className="
              text-[#696773]
              line-clamp-2
              max-w-4xl
            "
                >
                  {review.summary}
                </p>

                <button
                  onClick={() => navigate(`/reviews/${review.id}`)}
                  className="
                group
                flex items-center gap-2
                px-5 py-3
                rounded-2xl
                bg-[#1C1E22]
                text-[#B1B6A6]
                hover:text-white
                transition-all duration-300
                self-start
              "
                >
                  View Review
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      {totalPages > 0 && (
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="
              px-4 py-2
              rounded-xl
              bg-[#1C1E22]
              text-[#B1B6A6]
              disabled:opacity-40
            "
          >
            Previous
          </button>

          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`
            w-10 h-10 rounded-xl transition-all
            ${
              currentPage === index + 1
                ? "bg-[#819595] text-black"
                : "bg-[#1C1E22] text-[#B1B6A6]"
            }
          `}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="
              px-4 py-2
              rounded-xl
              bg-[#1C1E22]
              text-[#B1B6A6]
              disabled:opacity-40
            "
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}

export default ReviewCard;
