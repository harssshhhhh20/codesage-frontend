import Card from "../common/Card";
import ModelPerformanceCard from "./ModelPerformanceCard";
import QualityTrendCard from "./QualityTrendCard";
import RecentActivityCard from "./RecentActivityCard";
import SavedCallsCard from "./SavedCallsCard";
import SeverityCard from "./SeverityCard";
import TopFilesCard from "./TopProblemFilesCard";

type Props = {
  repositoryId?: number;
  aiCallsSaved: number;
  cacheHitRate: number;
};

function DashboardGrid({
  repositoryId,
  aiCallsSaved,
  cacheHitRate,
}: Props) {
  return (
    <div className="grid grid-cols-12 gap-8">
      <Card className="col-span-7 h-[420px]">
        <QualityTrendCard repositoryId={repositoryId} />
      </Card>

      <Card className="col-span-5 h-[420px] rounded-3xl justify-between">
        <RecentActivityCard repositoryId={repositoryId} />
      </Card>

      <Card className="col-span-3 h-[300px] rounded-3xl">
        <SeverityCard />
      </Card>

      <Card className="col-span-3 h-[300px] rounded-3xl">
        <SavedCallsCard
          aiCallsSaved={aiCallsSaved}
          cacheHitRate={cacheHitRate}
        />
      </Card>

      <Card className="col-span-6 h-[300px] rounded-3xl">
        <ModelPerformanceCard />
      </Card>

      <Card className="col-span-12 h-[400px] rounded-3xl">
        <TopFilesCard />
      </Card>
    </div>
  );
}

export default DashboardGrid;
