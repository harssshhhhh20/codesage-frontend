import {
  FiFileText,
  FiCopy,
  FiArrowRight,
} from "react-icons/fi";

function DiffViewer() {
  const changes = [
    {
      type: "removed",
      line: 22,
      code: 'String secret = "abc123";',
    },
    {
      type: "added",
      line: 22,
      code: 'String secret = System.getenv("JWT_SECRET");',
    },
    {
      type: "removed",
      line: 23,
      code: "jwt.setSecret(secret);",
    },
    {
      type: "added",
      line: 23,
      code: 'jwt.setSecret(System.getenv("JWT_SECRET"));',
    },
  ];

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl overflow-hidden">
      {/* Header */}
      <div className="p-8 border-b border-[#1C1E22]">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-4xl font-bold text-white">
              Diff Viewer
            </h2>

            <p className="text-[#696773] mt-3">
              SecurityConfig.java
            </p>
          </div>

          <div className="flex gap-3">
            <div className="px-4 py-2 rounded-2xl bg-emerald-500/10 text-emerald-400">
              +12
            </div>

            <div className="px-4 py-2 rounded-2xl bg-red-500/10 text-red-400">
              -3
            </div>

            <button
              className="
                h-12 w-12
                rounded-2xl
                bg-[#1C1E22]
                flex items-center justify-center
                text-[#B1B6A6]
                hover:text-white
                transition-all
              "
            >
              <FiCopy />
            </button>
          </div>
        </div>
      </div>

      {/* File Tab */}
      <div className="px-8 py-5 border-b border-[#1C1E22]">
        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#1C1E22] text-[#819595]">
          <FiFileText />
          SecurityConfig.java
        </div>
      </div>

      {/* Code */}
      <div className="overflow-x-auto font-mono text-sm">
        {changes.map((change, index) => (
          <div
            key={index}
            className={`
              flex
              border-b border-[#1C1E22]
              ${
                change.type === "added"
                  ? "bg-emerald-500/5"
                  : "bg-red-500/5"
              }
            `}
          >
            {/* Line */}
            <div
              className="
                w-16
                px-4
                py-4
                text-[#696773]
                border-r border-[#1C1E22]
              "
            >
              {change.line}
            </div>

            {/* Sign */}
            <div
              className={`
                w-10
                py-4
                text-center
                font-bold
                ${
                  change.type === "added"
                    ? "text-emerald-400"
                    : "text-red-400"
                }
              `}
            >
              {change.type === "added" ? "+" : "-"}
            </div>

            {/* Code */}
            <div
              className={`
                flex-1
                px-4
                py-4
                ${
                  change.type === "added"
                    ? "text-emerald-300"
                    : "text-red-300"
                }
              `}
            >
              {change.code}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-8 border-t border-[#1C1E22]">
        <button
          className="
            group
            flex items-center gap-2
            text-[#4DA3FF]
            hover:text-white
            transition-all
          "
        >
          View full diff

          <FiArrowRight
            className="
              transition-transform
              group-hover:translate-x-1
            "
          />
        </button>
      </div>
    </div>
  );
}

export default DiffViewer;