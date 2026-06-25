import DashboardGrid from "../components/dashboard/DashboardGrid";
import KpiRow from "../components/dashboard/KpiRow";
import { useDashboard } from "../hooks/useDashboard";
import { useRepositories } from "../hooks/useRepositories";

function Dashboard() {
  const dashboard = useDashboard();
  const repositories = useRepositories();
  if (dashboard.loading) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center">
        <h1 className="text-3xl font-bold">Loading Dashboard...</h1>
      </div>
    );
  }
  if (dashboard.error) {
    return (
      <div className="min-h-screen bg-[#000000] text-red-400 flex items-center justify-center">
        <h1 className="text-3xl font-bold">{dashboard.error}</h1>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#000000] text-white flex">
      <div className="flex-1 px-12 py-10">
        <div className="max-w-[1700px] mx-auto px-12 py-10">
          <div className="mb-12">
            <p className="text-[#696773] uppercase tracking-[0.3em] text-sm">
              Dashboard
            </p>

            <h1 className="text-7xl font-bold mt-4">Overview</h1>

            <p className="text-[#B1B6A6] text-xl mt-6 max-w-xl leading-relaxed">
              Monitor repository health and AI review performance.
            </p>
          </div>

          <div className="mb-8">
            <KpiRow
              totalReviews={dashboard.data?.totalReviews ?? 0}
              cacheHits={dashboard.data?.cacheHits ?? 0}
              averageResponseTime={dashboard.data?.averageResponseTime ?? 0}
              totalRepositories={dashboard.data?.totalRepositories ?? 0}
            />
          </div>

          <DashboardGrid
            repositoryId={repositories.data[0]?.id}
            aiCallsSaved={dashboard.data?.aiCallsSaved ?? 0}
            cacheHitRate={dashboard.data?.cacheHitRate ?? 0}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
