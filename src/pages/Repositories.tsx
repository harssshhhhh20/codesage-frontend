import { useState } from "react";
import RepositoryFilters from "../components/repositories/RepositoryFilters";
import RepositorySearch from "../components/repositories/RepositorySearch";
import RepositoryStats from "../components/repositories/RepositoryStats";
import RepositoryTable from "../components/repositories/RepositoryTable";
import AddRepositoryModal from "../components/repositories/AddRepositoryModel";

function Repositories() {
  const [openModal, setOpenModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="p-8 bg-black min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-5xl font-bold text-white">Repositories</h1>

          <p className="text-[#696773] mt-2">
            Manage and monitor connected repositories
          </p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="
            px-6 py-4
            rounded-2xl
            bg-[#819595]
            text-black
            font-semibold
        "
        >
          + Add Repository
        </button>
      </div>
      <RepositoryStats />
      <RepositorySearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <RepositoryFilters
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      <RepositoryTable
        searchTerm={searchTerm}
        activeFilter={activeFilter}
        refreshKey={refreshKey}
      />
      <AddRepositoryModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onRepositoryAdded={() => setRefreshKey((prev) => prev + 1)}
      />
    </div>
  );
}

export default Repositories;
