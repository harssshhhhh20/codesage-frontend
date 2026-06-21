import { useState } from "react";
import { FiX } from "react-icons/fi";
import { createRepository } from "../../services/repositoryService";

interface AddRepositoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRepositoryAdded: () => void;
}

function AddRepositoryModal({
  isOpen,
  onClose,
  onRepositoryAdded,
}: AddRepositoryModalProps) {
  const [repoUrl, setRepoUrl] = useState("");
  const [branch, setBranch] = useState("main");
  const [webhookEnabled, setWebhookEnabled] = useState(true);

  async function handleConnect() {
    try {
      const { owner, name } = extractRepoInfo(repoUrl);

      await createRepository(1, {
        name,
        owner,
        status: "Active",
      });

      setRepoUrl("");
      setBranch("main");
      setWebhookEnabled(true);
      onRepositoryAdded();
      onClose();
    } catch (error) {
      console.error(error);
    }
  }

  if (!isOpen) return null;

  function extractRepoInfo(url: string) {
    const parts = url.replace("https://github.com/", "").split("/");

    return {
      owner: parts[0],
      name: parts[1],
    };
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div
        className="
          w-full max-w-xl
          bg-[#141419]
          border border-[#1C1E22]
          rounded-3xl
          p-8
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Connect Repository
            </h2>

            <p className="text-[#696773] mt-1">
              Add a GitHub repository to CodeSage
            </p>
          </div>

          <button
            onClick={onClose}
            className="
              h-10 w-10
              rounded-xl
              bg-[#1C1E22]
              text-[#B1B6A6]
              hover:text-white
              transition-all
              flex items-center justify-center
            "
          >
            <FiX />
          </button>
        </div>

        {/* Repository URL */}
        <div className="mb-6">
          <label className="block text-[#B1B6A6] mb-3">Repository URL</label>

          <input
            type="text"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/harsh/ai-code-review-system"
            className="
              w-full
              bg-black
              border border-[#1C1E22]
              rounded-2xl
              px-5 py-4
              text-[#B1B6A6]
              outline-none
              focus:border-[#819595]
            "
          />
        </div>

        {/* Branch */}
        <div className="mb-8">
          <label className="block text-[#B1B6A6] mb-3">Default Branch</label>

          <input
            type="text"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="
              w-full
              bg-black
              border border-[#1C1E22]
              rounded-2xl
              px-5 py-4
              text-[#B1B6A6]
              outline-none
              focus:border-[#819595]
            "
          />
        </div>

        {/* Webhook */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-white font-medium">Enable Webhook</h3>

            <p className="text-[#696773] text-sm mt-1">
              Automatically review pull requests
            </p>
          </div>

          <button
            onClick={() => setWebhookEnabled(!webhookEnabled)}
            className={`
              h-8 w-16 rounded-full transition-all duration-300 relative
              ${webhookEnabled ? "bg-[#819595]" : "bg-[#1C1E22]"}
            `}
          >
            <div
              className={`
                absolute top-1
                h-6 w-6 rounded-full bg-white transition-all duration-300
                ${webhookEnabled ? "left-9" : "left-1"}
              `}
            />
          </button>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="
              px-6 py-3
              rounded-2xl
              border border-[#1C1E22]
              text-[#B1B6A6]
              hover:bg-[#1C1E22]
              transition-all
            "
          >
            Cancel
          </button>

          <button
            onClick={handleConnect}
            className="
              px-6 py-3
              rounded-2xl
              bg-[#819595]
              text-black
              font-semibold
              hover:opacity-90
              transition-all
            "
          >
            Connect
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddRepositoryModal;
