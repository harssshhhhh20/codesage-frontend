import { FiFolder, FiMoreHorizontal } from "react-icons/fi";
import RepositoryActions from "./RepositoryActions";
import { useRepositories } from "../../hooks/useRepositories";

type Props = {
  searchTerm: string;
  activeFilter: string;
  refreshKey: number;
};

function RepositoryTable({ searchTerm, activeFilter, refreshKey }: Props) {
  const { data, loading, error } = useRepositories(refreshKey);
  const filteredRepositories = data.filter((repo) => {
    const matchesSearch =
      repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repo.owner.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      activeFilter === "All" || repo.status === activeFilter;

    return matchesSearch && matchesFilter;
  });
  if (loading) {
    return (
      <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-10 text-center text-[#B1B6A6]">
        Loading repositories...
      </div>
    );
  }
  if (error) {
    return (
      <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-10 text-center text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl overflow-visible min-h-screen">
      <table className="w-full">
        <thead className="border-b border-[#1C1E22] text-[#696773]">
          <tr className="text-left">
            <th className="px-8 py-5 font-medium">Repository</th>
            <th className="px-8 py-5 font-medium">Language</th>
            <th className="px-8 py-5 font-medium">Status</th>
            <th className="px-8 py-5 font-medium">Last Review</th>
            <th className="px-8 py-5 font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredRepositories.map((repo) => (
            <tr
              key={repo.id}
              className="border-b border-[#1C1E22] transition-all duration-300"
            >
              <td className="px-8 py-6">
                <div
                  className="
                    group
                    flex items-center gap-4
                    rounded-2xl
                    px-3 py-2
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:bg-[#1C1E22]
                    cursor-pointer
                    w-fit
                  "
                >
                  <div
                    className="
                      h-12 w-12
                      rounded-2xl
                      bg-[#1C1E22]
                      flex items-center justify-center
                      shrink-0
                    "
                  >
                    <FiFolder className="text-[#819595]" />
                  </div>

                  <div>
                    <p
                      className="
                        text-white
                        font-semibold
                        transition-colors duration-300
                        group-hover:text-[#819595]
                      "
                    >
                      {repo.name}
                    </p>

                    <p className="text-[#696773] text-sm">
                      github.com/{repo.owner}/{repo.name}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-8 py-6">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    true
                      ? "bg-orange-500/20 text-orange-400"
                      : false
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-gray-500/20 text-gray-400"
                  }`}
                >
                  Java
                </span>
              </td>

              <td className="px-8 py-6">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    repo.status === "Active"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {repo.status}
                </span>
              </td>

              <td className="px-8 py-6 text-[#B1B6A6]"> - </td>

              <td className="px-8 py-6">
                <RepositoryActions
                  repositoryId={repo.id}
                  repoName={repo.name}
                  owner={repo.owner}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RepositoryTable;
