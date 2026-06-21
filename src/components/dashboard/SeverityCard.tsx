import { useSeverity } from "../../hooks/useSeverity";

function SeverityCard() {
  const { data, loading, error } = useSeverity();
  const severityData = [
    {
      level: "Critical",
      count: data?.high ?? 0,
      color: "bg-red-500",
    },
    {
      level: "Major",
      count: data?.medium ?? 0,
      color: "bg-orange-500",
    },
    {
      level: "Minor",
      count: data?.low ?? 0,
      color: "bg-yellow-500",
    },
  ];
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-[#B1B6A6]">
        Loading severity...
      </div>
    );
  }
  if (error || !data) {
    return (
      <div className="h-full flex items-center justify-center text-red-400">
        Failed to load severity
      </div>
    );
  }
  return (
    <div className="h-full flex flex-col">
      <div>
        <p className="text-[#B1B6A6] text-sm">Severity</p>
        <h2 className="text-2xl font-semibold text-white mt-1">Distribution</h2>
      </div>
      <div className="flex-1 flex flex-col justify-center gap-2 mt-2">
        {severityData.map((item) => (
          <div key={item.level}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />

                <p className="text-[#B1B6A6]">{item.level}</p>
              </div>

              <p className="text-white text-xl font-bold">{item.count}</p>
            </div>

            <div className="w-full h-2 rounded-full bg-[#363946]">
              <div
                className={`${item.color} h-2 rounded-full`}
                style={{
                  width: `${
                    (item.count /
                      Math.max(...severityData.map((s) => s.count), 1)) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SeverityCard;
