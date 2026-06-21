import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useReviews } from "../../hooks/useReviews";

import type { Review } from "../../types/Review";

type Props = {
  reviews: Review[];
  searchTerm: string;
  activeFilter: string;
};

function ReviewCard({ reviews, searchTerm, activeFilter }: Props) {
  const navigate = useNavigate();
  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.repositoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.summary.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      activeFilter === "All" || review.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {filteredReviews.map((review) => (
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
                PR #{review.id}
              </h2>

              <p className="mt-2 text-[#696773]">{review.repositoryName}</p>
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

          <div className="flex items-center justify-between">
            <p className="text-[#696773]">{review.summary}</p>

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
            "
            >
              View Review
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ReviewCard;
