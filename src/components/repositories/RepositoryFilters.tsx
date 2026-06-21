import { useState } from "react";

type Props = {
  activeFilter: string;
  setActiveFilter: React.Dispatch<React.SetStateAction<string>>;
};

function RepositoryFilters({ activeFilter, setActiveFilter }: Props) {

  const filters = ["All", "Active", "Inactive"];

  return (
    <div className="flex gap-3 mb-6">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`
            px-5 py-2 rounded-2xl border transition-all duration-300
            ${
              activeFilter === filter
                ? "bg-[#819595] text-black border-[#819595]"
                : "bg-[#141419] text-[#B1B6A6] border-[#1C1E22] hover:border-[#819595]"
            }
          `}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default RepositoryFilters;
