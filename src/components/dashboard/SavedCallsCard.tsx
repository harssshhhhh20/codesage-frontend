type Props = {
  aiCallsSaved: number;
  cacheHitRate: number;
};

function SavedCallsCard({ aiCallsSaved, cacheHitRate }: Props) {
  return (
    <div className="h-full flex flex-col justify-between">
      <div>
        <p className="text-[#B1B6A6] text-sm">Cache</p>
        <h2 className="text-xl font-semibold text-white mt-2">
          AI Calls Saved
        </h2>
      </div>
      <div className="flex flex-col items-center mt-2">
        <h1 className="text-6xl font-bold text-white">{aiCallsSaved}</h1>

        <p className="text-[#B1B6A6] text-lg mt-4">Cache Hits</p>

        <p className="text-[#696773] mt-2">
          ≈ ${(aiCallsSaved * 0.02).toFixed(2)} saved
        </p>
      </div>
      <div className="flex justify-center mt-2">
        <div
          className="
          px-2
          py-3
          rounded-full
          bg-[#363946]
          "
        >
          <p className="text-[#819595] text-sm font-medium">
            ↑ {cacheHitRate.toFixed(0)}% cache hit rate
          </p>
        </div>
      </div>
    </div>
  );
}

export default SavedCallsCard;
