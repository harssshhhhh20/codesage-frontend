import { FiTrash2 } from "react-icons/fi";

function DangerZone() {
  return (
    <div className="bg-[#141419] border border-red-500/20 rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-red-400">
            Danger Zone
          </h2>

          <p className="mt-2 text-[#696773]">
            Irreversible account actions
          </p>
        </div>

        <div className="h-12 w-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-400">
          <FiTrash2 size={20} />
        </div>
      </div>

      <div
        className="
          bg-[#111216]
          border border-red-500/20
          rounded-2xl
          p-6
          flex items-center justify-between
        "
      >
        <div>
          <h3 className="text-white font-semibold">
            Delete Account
          </h3>

          <p className="text-[#696773] mt-1">
            Permanently remove your account and all associated repositories.
          </p>
        </div>

        <button
          className="
            px-6 py-4
            rounded-2xl
            bg-red-500/10
            text-red-400
            hover:bg-red-500/20
            transition-all
          "
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default DangerZone;