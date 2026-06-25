import { FiCpu, FiTarget, FiCheckCircle, FiAlertCircle } from "react-icons/fi";

import type { Review } from "../../types/Review";
import { useTopFiles } from "../../hooks/useTopFiles";

type Props = {
  repositoryId?: number;
};

function TopProblemFiles({ repositoryId }: Props) {
  const { data: topFiles, loading, error } = useTopFiles(repositoryId);
  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Top Problem Files</h2>

          <p className="mt-2 text-[#696773]">
            Files with the most reported issues
          </p>
        </div>

        <div
          className="
            h-12
            w-12
            rounded-2xl
            bg-[#1C1E22]
            flex items-center justify-center
            text-[#819595]
          "
        >
          <FiAlertCircle size={20} />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-5">
        {topFiles.map((file) => (
          <div
            key={file.fileName}
            className="
        flex
        items-center
        justify-between
        border-b border-[#1C1E22]
        pb-4
      "
          >
            <div>
              <div className="text-white font-semibold">{file.fileName}</div>

              <div className="text-sm text-[#696773]">Issue source</div>
            </div>

            <div
              className="
          px-4 py-2
          rounded-2xl
          bg-[#1C1E22]
          text-red-400
          font-bold
        "
            >
              {file.issueCount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopProblemFiles;
