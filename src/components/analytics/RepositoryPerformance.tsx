import { FiAward, FiTrendingUp } from "react-icons/fi";
import type { Review } from "../../types/Review";
import type { Repository } from "../../types/Repository";
import { id } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

type Props = {
  reviews: Review[];
  repositories: Repository[];
};

function RepositoryPerformance({ reviews, repositories }: Props) {
  const navigate = useNavigate();

  const repositoryMap = new Map<
    string,
    {
      totalScore: number;
      count: number;
    }
  >();

  reviews.forEach((review) => {
    if (!repositoryMap.has(review.repositoryName)) {
      repositoryMap.set(review.repositoryName, {
        totalScore: 0,
        count: 0,
      });
    }

    const repo = repositoryMap.get(review.repositoryName)!;

    repo.totalScore += review.qualityScore;

    repo.count++;
  });

  const repositoryStats = Array.from(repositoryMap.entries())
    .map(([name, value]) => ({
      name,
      score: Number((value.totalScore / value.count).toFixed(1)),
    }))
    .sort((a, b) => b.score - a.score);
  const repositoryCards = repositories.map((repository) => {
    const stats = repositoryStats.find((repo) => repo.name === repository.name);

    return {
      id: repository.id,
      name: repository.name,
      score: stats?.score,
    };
  });

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">
            Repository Performance
          </h2>

          <p className="text-[#696773] mt-2">Repository quality rankings</p>
        </div>

        <div className="h-12 w-12 rounded-2xl bg-[#1C1E22] flex items-center justify-center text-[#819595]">
          <FiAward size={20} />
        </div>
      </div>

      {/* Repositories */}
      <div className="space-y-4">
        {repositoryCards.map((repo, index) => (
          <div
            key={repo.id}
            onClick={() => navigate(`/analytics/repositories/${repo.id}`)}
            className="
              bg-[#111216]
              border border-[#1C1E22]
              rounded-2xl
              p-4
              cursor-pointer
              transition-all duration-300
              hover:border-[#819595]
              hover:-translate-y-1
            "
          >
            <div className="flex items-center justify-between mb-3">
              {/* Left */}
              <div className="flex items-center gap-4">
                <div
                  className={`
                    h-10 w-10 rounded-xl flex items-center justify-center font-bold text-sm
                    ${
                      index + 1 === 1
                        ? "bg-yellow-500/10 text-yellow-400"
                        : index + 1 === 2
                          ? "bg-gray-500/10 text-gray-300"
                          : index + 1 === 3
                            ? "bg-orange-500/10 text-orange-400"
                            : "bg-[#1C1E22] text-[#B1B6A6]"
                    }
                  `}
                >
                  {index + 1}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {repo.name}
                  </h3>

                  <p className="text-sm text-[#696773]">
                    {repo.score ? "Quality Score" : "No reviews yet"}
                  </p>
                </div>
              </div>

              {/* Score */}
              <div className="flex items-center gap-2">
                <FiTrendingUp className="text-[#819595]" />

                <span className="text-xl font-bold text-white">
                  {repo.score ?? "-"}
                </span>
              </div>
            </div>

            {/* Progress */}
            <div className="h-2 bg-[#1C1E22] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-[#819595]"
                style={{
                  width: `${(repo.score ?? 0) * 10}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RepositoryPerformance;
