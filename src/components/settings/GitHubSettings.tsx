import {
  FiGithub,
  FiCheckCircle,
  FiExternalLink,
} from "react-icons/fi";

function GitHubSettings() {
  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">
            GitHub Integration
          </h2>

          <p className="mt-2 text-[#696773]">
            Manage your connected GitHub account
          </p>
        </div>

        <div
          className="
            h-12 w-12
            rounded-2xl
            bg-[#1C1E22]
            flex items-center justify-center
            text-white
          "
        >
          <FiGithub size={20} />
        </div>
      </div>

      {/* Status Card */}
      <div
        className="
          bg-[#111216]
          border border-[#1C1E22]
          rounded-2xl
          p-6
        "
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <FiCheckCircle className="text-green-400" />

              <span className="text-white font-semibold">
                Connected
              </span>
            </div>

            <p className="mt-3 text-[#696773]">
              Username: harsh-github
            </p>
          </div>

          <button
            className="
              h-12 w-12
              rounded-2xl
              bg-[#1C1E22]
              text-[#819595]
              flex items-center justify-center
              hover:text-white
              transition-all
            "
          >
            <FiExternalLink />
          </button>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">
        <button
          className="
            px-6 py-4
            rounded-2xl
            bg-[#819595]
            text-black
            font-semibold
            hover:opacity-90
            transition-all
          "
        >
          Reconnect
        </button>

        <button
          className="
            px-6 py-4
            rounded-2xl
            border border-red-500/20
            text-red-400
            hover:bg-red-500/10
            transition-all
          "
        >
          Disconnect
        </button>
      </div>
    </div>
  );
}

export default GitHubSettings;