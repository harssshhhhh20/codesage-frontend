import {
  FiFileText,
  FiArrowRight,
} from "react-icons/fi";

function FilesChanged() {
  const files = [
    {
      name: "SecurityConfig.java",
      additions: 12,
      deletions: 3,
    },
    {
      name: "UserService.java",
      additions: 5,
      deletions: 2,
    },
    {
      name: "AuthController.java",
      additions: 8,
      deletions: 1,
    },
  ];

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-white">
          Files Changed
        </h2>

        <div className="px-4 py-2 rounded-2xl bg-[#1C1E22] text-[#B1B6A6]">
          {files.length} files
        </div>
      </div>

      {/* Files */}
      <div className="space-y-3">
        {files.map((file) => (
          <div
            key={file.name}
            className="
              group
              flex items-center justify-between
              px-5 py-4
              rounded-3xl
              border border-[#1C1E22]
              bg-[#111216]
              hover:border-[#2A2D33]
              transition-all duration-300
              cursor-pointer
            "
          >
            {/* Left */}
            <div className="flex items-center gap-4">
              <div
                className="
                  h-10
                  w-10
                  rounded-2xl
                  bg-[#1C1E22]
                  flex items-center justify-center
                  text-[#819595]
                "
              >
                <FiFileText />
              </div>

              <div>
                <p className="text-white font-medium">
                  {file.name}
                </p>

                <p className="text-[#696773] text-sm">
                  Java Source File
                </p>
              </div>
            </div>

            {/* Changes */}
            <div className="flex gap-2">
              <div className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-400 text-sm">
                +{file.additions}
              </div>

              <div className="px-3 py-1 rounded-xl bg-red-500/10 text-red-400 text-sm">
                -{file.deletions}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <button
        className="
          group
          mt-8
          flex items-center gap-2
          text-[#4DA3FF]
          hover:text-white
          transition-all
        "
      >
        View all files

        <FiArrowRight
          className="
            transition-transform
            group-hover:translate-x-1
          "
        />
      </button>
    </div>
  );
}

export default FilesChanged;