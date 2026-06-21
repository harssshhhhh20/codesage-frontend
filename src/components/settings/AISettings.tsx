import { FiCpu } from "react-icons/fi";

function AISettings() {
  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">
            AI Settings
          </h2>

          <p className="mt-2 text-[#696773]">
            Configure AI provider and model preferences
          </p>
        </div>

        <div
          className="
            h-12 w-12
            rounded-2xl
            bg-[#1C1E22]
            flex items-center justify-center
            text-[#819595]
          "
        >
          <FiCpu size={20} />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Provider */}
        <div>
          <label className="block text-sm text-[#B1B6A6] mb-2">
            Provider
          </label>

          <select
            className="
              w-full
              bg-[#111216]
              border border-[#1C1E22]
              rounded-2xl
              px-5 py-4
              text-white
              outline-none
            "
          >
            <option>OpenAI</option>
            <option>Claude</option>
            <option>Gemini</option>
          </select>
        </div>

        {/* Model */}
        <div>
          <label className="block text-sm text-[#B1B6A6] mb-2">
            Model
          </label>

          <select
            className="
              w-full
              bg-[#111216]
              border border-[#1C1E22]
              rounded-2xl
              px-5 py-4
              text-white
              outline-none
            "
          >
            <option>GPT-5</option>
            <option>Claude Sonnet</option>
            <option>Gemini Pro</option>
          </select>
        </div>

        {/* Temperature */}
        <div>
          <label className="block text-sm text-[#B1B6A6] mb-2">
            Temperature
          </label>

          <input
            type="number"
            value="0.2"
            readOnly
            className="
              w-full
              bg-[#111216]
              border border-[#1C1E22]
              rounded-2xl
              px-5 py-4
              text-white
              outline-none
            "
          />
        </div>
      </div>

      <button
        className="
          mt-8
          px-6 py-4
          rounded-2xl
          bg-[#819595]
          text-black
          font-semibold
          hover:opacity-90
          transition-all
        "
      >
        Save AI Settings
      </button>
    </div>
  );
}

export default AISettings;