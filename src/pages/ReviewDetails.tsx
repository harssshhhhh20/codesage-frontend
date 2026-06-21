import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useReview } from "../hooks/useReview";

import ReviewSummary from "../components/reviewDetails/ReviewSummary";
import ReviewMetadata from "../components/reviewDetails/ReviewMetadata";
import FilesChanged from "../components/reviewDetails/FilesChanged";

import IssueList from "../components/reviewDetails/IssueList";
import AISuggestion from "../components/reviewDetails/AISuggestion";
import DiffViewer from "../components/reviewDetails/DiffViewer";

function ReviewDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, loading, error } = useReview(Number(id));
  if (loading) {
    return <div className="p-8 text-[#B1B6A6]">Loading review...</div>;
  }
  if (error || !data) {
    return <div className="p-8 text-red-400">{error}</div>;
  }

  return (
    <div className="bg-[#0A0A0B] min-h-screen p-8">
      {/* Back */}
      <button
        onClick={() => navigate("/reviews")}
        className="
          flex items-center gap-3
          text-[#696773]
          hover:text-white
          transition-all duration-300
          mb-8
        "
      >
        <FiArrowLeft />
        Back to Reviews
      </button>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* LEFT */}
        <div className="xl:col-span-5">
          <div className="sticky top-8 space-y-8">
            <ReviewSummary review={data} />
            <ReviewMetadata review={data} />
            <FilesChanged />
          </div>
        </div>

        {/* RIGHT */}
        <div className="xl:col-span-7 space-y-8">
          <IssueList review={data} />
          <AISuggestion />
          <DiffViewer />
        </div>
      </div>
    </div>
  );
}

export default ReviewDetails;
