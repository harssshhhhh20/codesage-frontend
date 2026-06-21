import { useEffect, useRef, useState } from "react";
import {
  FiMoreHorizontal,
  FiEye,
  FiRefreshCw,
  FiTrash2,
} from "react-icons/fi";

function RepositoryActions() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="
          h-10 w-10
          rounded-xl
          bg-[#1C1E22]
          text-[#B1B6A6]
          hover:text-white
          transition-all duration-300
          flex items-center justify-center
          cursor-pointer
        "
      >
        <FiMoreHorizontal />
      </button>

      {open && (
        <div
          className="
            absolute right-0 mt-3 w-52
            bg-[#141419]
            border border-[#1C1E22]
            rounded-2xl
            overflow-hidden
            z-50
            shadow-xl
          "
        >
          <button
            className="
              w-full px-5 py-4
              flex items-center gap-3
              text-[#B1B6A6]
              hover:bg-[#1C1E22]
              hover:text-white
              transition-all
            "
          >
            <FiEye />
            View Repository
          </button>

          <button
            className="
              w-full px-5 py-4
              flex items-center gap-3
              text-[#B1B6A6]
              hover:bg-[#1C1E22]
              hover:text-white
              transition-all
            "
          >
            <FiRefreshCw />
            Sync Repository
          </button>

          <button
            className="
              w-full px-5 py-4
              flex items-center gap-3
              text-red-400
              hover:bg-red-500/10
              transition-all
            "
          >
            <FiTrash2 />
            Delete Repository
          </button>
        </div>
      )}
    </div>
  );
}

export default RepositoryActions;