import ProfileSettings from "../components/settings/ProfileSettings";
import GitHubSettings from "../components/settings/GitHubSettings";
import AISettings from "../components/settings/AISettings";
import NotificationSettings from "../components/settings/NotificationSettings";
import DangerZone from "../components/settings/DangerZone";

function Settings() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] p-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">
          Settings
        </h1>

        <p className="mt-3 text-lg text-[#696773]">
          Configure your profile, integrations and preferences
        </p>
      </div>

      <div className="space-y-8">
        <ProfileSettings />

        <GitHubSettings />

        <AISettings />

        <NotificationSettings />

        <DangerZone />
      </div>
    </div>
  );
}

export default Settings;