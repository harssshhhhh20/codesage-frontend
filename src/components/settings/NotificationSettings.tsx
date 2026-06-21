import { FiBell } from "react-icons/fi";

function NotificationSettings() {
  const settings = [
    {
      title: "Email Alerts",
      description: "Receive email notifications for important events",
      enabled: true,
    },
    {
      title: "Pull Request Reviews",
      description: "Notify when new reviews are generated",
      enabled: true,
    },
    {
      title: "Weekly Reports",
      description: "Receive weekly analytics summaries",
      enabled: false,
    },
  ];

  return (
    <div className="bg-[#141419] border border-[#1C1E22] rounded-3xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">
            Notifications
          </h2>

          <p className="mt-2 text-[#696773]">
            Configure alerts and reports
          </p>
        </div>

        <div className="h-12 w-12 rounded-2xl bg-[#1C1E22] flex items-center justify-center text-[#819595]">
          <FiBell size={20} />
        </div>
      </div>

      <div className="space-y-5">
        {settings.map((setting) => (
          <div
            key={setting.title}
            className="
              bg-[#111216]
              border border-[#1C1E22]
              rounded-2xl
              p-5
              flex items-center justify-between
            "
          >
            <div>
              <h3 className="text-white font-semibold">
                {setting.title}
              </h3>

              <p className="text-[#696773] text-sm mt-1">
                {setting.description}
              </p>
            </div>

            <div
              className={`
                w-14 h-8 rounded-full flex items-center px-1
                ${setting.enabled ? "bg-[#819595]" : "bg-[#1C1E22]"}
              `}
            >
              <div
                className={`
                  h-6 w-6 rounded-full bg-white transition-all
                  ${setting.enabled ? "translate-x-6" : ""}
                `}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotificationSettings;