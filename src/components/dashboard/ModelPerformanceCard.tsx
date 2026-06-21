function ModelPerformanceCard() {
  return (
    <div className="h-full flex flex-col justify-between">

      <div>
        <p className="text-[#B1B6A6] text-sm">
          Model Performance
        </p>

        <h2 className="text-xl font-semibold text-white mt-2">
          Active Model
        </h2>
      </div>

      <div className="text-center">

        <h1 className="text-4xl font-bold text-white">
          Nemotron
        </h1>

        <p className="text-[#819595] mt-3">
          nvidia/nemotron-nano-9b-v2
        </p>

      </div>
      <div className="flex justify-between items-end px-8">

        <div>

          <h2 className="text-4xl font-bold text-white">
            32s
          </h2>

          <p className="text-[#696773] mt-1">
            Average Latency
          </p>

        </div>

        <div className="text-right">

          <h2 className="text-4xl font-bold text-white">
            42
          </h2>

          <p className="text-[#696773] mt-1">
            Reviews
          </p>

        </div>

      </div>

    </div>
  );
}

export default ModelPerformanceCard;