import { FiUser } from "react-icons/fi";
import { useEffect, useState } from "react";
import { getCurrentUser, type User } from "../../services/UserService";

function ProfileSettings() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(console.error);
  }, []);

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">
            Profile Settings
          </h2>

          <p className="mt-2 text-[#696773]">
            Manage your account information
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
          <FiUser size={20} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="text-[#B1B6A6] text-sm mb-2 block">
            Username
          </label>

          <input
            type="text"
            value={user?.username ?? ""}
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

        {/* Email */}
        <div>
          <label className="text-[#B1B6A6] text-sm mb-2 block">
            Email
          </label>

          <input
            type="email"
            value={user?.email ?? ""}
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
        Update Profile
      </button>
    </div>
  );
}

export default ProfileSettings;