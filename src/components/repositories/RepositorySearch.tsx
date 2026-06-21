import { FiSearch } from "react-icons/fi";

type Props = {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
};

function RepositorySearch({ searchTerm, setSearchTerm }: Props) {
  return (
    <div
      className="
        mb-6
        bg-[#141419]
        border border-[#1C1E22]
        rounded-3xl
        px-5 py-4
        flex items-center gap-4
      "
    >
      <FiSearch className="text-[#696773] text-xl" />

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search repositories..."
        className="
          bg-transparent
          flex-1
          outline-none
          text-[#B1B6A6]
          placeholder:text-[#696773]
        "
      />
    </div>
  );
}

export default RepositorySearch;
