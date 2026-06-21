import Card from "../common/Card";

type Props = {
  totalReviews: number;
  cacheHits: number;
  averageResponseTime: number;
  totalRepositories: number;
};

function KpiRow({
  totalReviews,
  cacheHits,
  averageResponseTime,
  totalRepositories,
}: Props) {
  return (
    <div className="grid grid-cols-5 gap-6 mb-10">

      <Card className="h-[150px] flex flex-col justify-between">
        <div>
          <p className="text-[#B1B6A6] text-sm">Total Reviews</p>
        </div>

        <div className="flex items-end justify-between mt-3">
          <h1 className="text-5xl font-bold text-white">{totalReviews}</h1>
        </div>
      </Card>

      <Card className="h-[150px] flex flex-col justify-between">
        <div>
          <p className="text-[#B1B6A6] text-sm">Cache Hits</p>
        </div>

        <div className="flex items-end justify-between mt-3">
          <h1 className="text-5xl font-bold text-white">{cacheHits}</h1>
        </div>
      </Card>

      <Card className="h-[150px] flex flex-col justify-between">
        <div>
          <p className="text-[#B1B6A6] text-sm">CacheHit Rate</p>
        </div>

        <div className="flex items-end justify-between mt-3">
          <h1 className="text-5xl font-bold text-white">43%</h1>
        </div>
      </Card>

      <Card className="h-[150px] flex flex-col justify-between">
        <div>
          <p className="text-[#B1B6A6] text-sm">Response Time</p>
        </div>

        <div className="flex items-end justify-between gap-3 mt-3">
          <h1 className="text-5xl font-bold text-white">{(averageResponseTime / 1000).toFixed(1)}s</h1>
        </div>
      </Card>

      <Card className="h-[150px] flex flex-col justify-between">
        <div>
          <p className="text-[#B1B6A6] text-sm">Repositories</p>
        </div>

        <div className="flex items-end justify-between mt-3">
          <h1 className="text-5xl font-bold text-white">{totalRepositories}</h1>
        </div>
      </Card>

    </div>
  );
}

export default KpiRow;