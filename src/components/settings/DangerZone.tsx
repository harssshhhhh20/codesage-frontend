import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function DangerZone() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="bg-[#141419] border border-red-500/20 rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-red-400">
            Danger Zone
          </h2>

          <p className="mt-2 text-[#696773]">
            Session and account actions
          </p>
        </div>

        <div className="h-12 w-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-400">
          <FiLogOut size={20} />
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
            Logout
          </h3>

          <p className="text-[#696773] mt-1">
            Sign out and return to the login page.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="
            px-6 py-4
            rounded-2xl
            bg-red-500/10
            text-red-400
            hover:bg-red-500/20
            transition-all
          "
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default DangerZone;