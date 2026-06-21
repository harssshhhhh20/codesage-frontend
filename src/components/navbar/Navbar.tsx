import { FiBell, FiSettings, FiUser, FiCode } from "react-icons/fi";

function Navbar() {
  return (
    <div
  className="
  w-fit
  flex
  items-center
  gap-4
  px-5
  py-4
  rounded-3xl
  border border-[#1C1E22]
  bg-[#111214]/80
  backdrop-blur-xl
  shadow-lg
  "
>
      <div className="flex items-center gap-3 mr-6">
        <div
          className="
          h-10
          w-10
          rounded-2xl
          bg-[#363946]
          flex
          items-center
          justify-center
          "
        >
          <FiCode className="text-[#819595] text-xl" />
        </div>

        <h1 className="text-2xl font-bold">
          <span className="text-white">Code</span>
          <span className="text-[#819595]">Sage</span>
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="
          px-5
          py-2
          rounded-full
          bg-[#363946]
          text-white
          font-medium
          "
        >
          Overview
        </button>

        <button
          className="
          px-5
          py-2
          rounded-full
          text-[#B1B6A6]
          hover:bg-[#1C1E22]
          hover:text-white
          transition-all
          "
        >
          Repositories
        </button>

        <button
          className="
          px-5
          py-2
          rounded-full
          text-[#B1B6A6]
          hover:bg-[#1C1E22]
          hover:text-white
          transition-all
          "
        >
          Reviews
        </button>

        <button
          className="
          px-5
          py-2
          rounded-full
          text-[#B1B6A6]
          hover:bg-[#1C1E22]
          hover:text-white
          transition-all
          "
        >
          Analytics
        </button>

        <button
          className="
          px-5
          py-2
          rounded-full
          text-[#B1B6A6]
          hover:bg-[#1C1E22]
          hover:text-white
          transition-all
          "
        >
          AI Insights
        </button>
      </div>

      <div className="w-px h-8 bg-[#1C1E22] mx-2" />

      <div className="flex items-center gap-3">
        <button
          className="
          h-10
          w-10
          rounded-full
          bg-[#1C1E22]
          text-[#B1B6A6]
          flex
          items-center
          justify-center
          hover:bg-[#363946]
          hover:text-white
          transition-all
          "
        >
          <FiBell />
        </button>

        <button
          className="
          h-10
          w-10
          rounded-full
          bg-[#1C1E22]
          text-[#B1B6A6]
          flex
          items-center
          justify-center
          hover:bg-[#363946]
          hover:text-white
          transition-all
          "
        >
          <FiSettings />
        </button>

        <div
          className="
          h-10
          w-10
          rounded-full
          bg-[#819595]
          text-black
          flex
          items-center
          justify-center
          font-semibold
          "
        >
          <FiUser />
        </div>
      </div>
    </div>
  );
}

export default Navbar;