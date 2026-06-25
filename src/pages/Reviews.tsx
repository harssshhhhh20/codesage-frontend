import ReviewCard from "../components/reviews/ReviewCard";
import ReviewFilters from "../components/reviews/ReviewFilters";
import ReviewSearch from "../components/reviews/ReviewSearch";
import ReviewStats from "../components/reviews/ReviewStats";
import { useReviews } from "../hooks/useReviews";
import { useState } from "react";

function Reviews() {
  const { data, loading, error } = useReviews();

  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("COMPLETED");
  const [currentPage, setCurrentPage] = useState(1);
  if (loading) {
    return <div className="p-8 text-[#B1B6A6]">Loading reviews...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-400">{error}</div>;
  }
  return (
    <div className="p-8 bg-black min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">Reviews</h1>

        <p className="text-[#696773] mt-2">
          Monitor pull request reviews and AI insights
        </p>
      </div>

      <ReviewStats reviews={data} />

      <ReviewSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <ReviewFilters
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      <ReviewCard
        reviews={data}
        searchTerm={searchTerm}
        activeFilter={activeFilter}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default Reviews;
