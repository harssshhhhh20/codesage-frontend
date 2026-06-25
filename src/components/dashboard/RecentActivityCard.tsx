import { useQualityTrends } from "../../hooks/useQualityTrends";
import { buildActivities } from "../../utils/Utils";

type Props = {
  repositoryId?: number;
};

function RecentActivityCard({ repositoryId }: Props) {
  if (!repositoryId) {
    return (
      <div className="h-full flex items-center justify-center text-[#B1B6A6]">
        No repositories connected
      </div>
    );
  }

  const { data, loading, error } = useQualityTrends(repositoryId);

  const activities = buildActivities(data);
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-[#B1B6A6]">
        Loading activity...
      </div>
    );
  }
  if (error) {
    return (
      <div className="h-full flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div>
        <p className="text-[#B1B6A6] text-sm">Activity</p>

        <h2 className="text-2xl font-semibold text-white mt-2">
          Recent Activity
        </h2>
      </div>
      <div className="flex-1 mt-8 space-y-7">
        {activities.map((activity) => (
          <div
            key={activity.title}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div
                className="
                w-2.5
                h-2.5
                rounded-full
                bg-[#819595]
                "
              />

              <p className="text-white">{activity.title}</p>
            </div>

            <p className="text-sm text-[#696773]">{activity.time}</p>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t border-[#1C1E22]">
        <p className="text-sm text-[#B1B6A6]">Last updated just now</p>
      </div>
    </div>
  );
}

export default RecentActivityCard;
