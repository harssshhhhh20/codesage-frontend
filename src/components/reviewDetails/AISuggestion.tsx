import {
  FiArrowRight,
  FiCheckCircle,
  FiChevronRight,
} from "react-icons/fi";

function AISuggestion() {
  const suggestions = [
    "Move JWT secret to environment variables",
    "Add input validation for authentication requests",
    "Consider using @Async for non-blocking operations",
  ];

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-4xl font-bold text-white">
          AI Suggestions
        </h2>

        <div className="px-4 py-2 rounded-2xl bg-[#1C1E22] text-[#B1B6A6]">
          {suggestions.length} suggestions
        </div>
      </div>

      {/* Suggestions */}
      <div className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="
              group
              flex items-center justify-between
              p-5
              rounded-3xl
              border border-[#1C1E22]
              bg-[#111216]
              transition-all duration-300
              hover:border-[#2A2D33]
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
                "
              >
                <FiCheckCircle className="text-emerald-400" />
              </div>

              <p className="text-lg text-white font-medium">
                {suggestion}
              </p>
            </div>

            {/* Arrow */}
            <FiChevronRight
              className="
                text-[#696773]
                text-xl
                transition-transform
                group-hover:translate-x-1
              "
            />
          </div>
        ))}
      </div>

      {/* Footer */}
      <button className="group mt-8 flex items-center gap-2 text-[#4DA3FF] hover:text-white transition-all">
        View all suggestions

        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}

export default AISuggestion;