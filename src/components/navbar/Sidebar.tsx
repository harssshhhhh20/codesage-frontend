import {
  FiHome,
  FiFolder,
  FiFileText,
  FiBarChart2,
  FiCpu,
  FiSettings,
  FiCode,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <div
      className={`
        ${collapsed ? "w-24" : "w-72"}
        min-h-screen
        border-r border-[#1C1E22]
        bg-black
        flex flex-col
        sticky top-0
        transition-all duration-300
      `}
    >
      <div className="px-6 py-8 flex flex-col gap-6">
        <div
          className={`
            flex items-center
            ${collapsed ? "flex-col gap-4" : "justify-between"}
          `}
        >
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0">
            <svg
              height="40"
              width="50"
              viewBox="0 0 50 40"
              xmlns="http://www.w3.org/2000/svg"
              data-logo="logo"
            >
              <g
                transform="translate(0, 0)&#10;    rotate(0 24.5 20)"
                id="logogram"
              >
                <path
                  fill="#B1B6A6"
                  d="M17 0C17.5523 0 18 0.447715 18 1V8.39648C18 8.61918 18.2693 8.7307 18.4268 8.57324L26.4141 0.585938C26.7891 0.210936 27.2978 7.97938e-05 27.8281 0H36.5859C36.8511 4.04019e-05 37.1055 0.105468 37.293 0.292969L40.293 3.29297C40.6834 3.68347 40.6834 4.31653 40.293 4.70703L36.4268 8.57324C36.2693 8.73073 36.3808 8.99997 36.6035 9H44.5859C44.8511 9.00004 45.1055 9.10547 45.293 9.29297L48.293 12.293C48.6834 12.6835 48.6834 13.3165 48.293 13.707L44.3535 17.6465C44.1583 17.8417 44.1583 18.1583 44.3535 18.3535L47.5859 21.5859C48.4914 22.4914 49 23.7195 49 25C49 26.2805 48.4913 27.5086 47.5859 28.4141L36.5859 39.4141C36.2109 39.7891 35.7022 39.9999 35.1719 40H32C31.4477 40 31 39.5523 31 39V31.6035C31 31.3808 30.7307 31.2693 30.5732 31.4268L22.5859 39.4141C22.2109 39.7891 21.7022 39.9999 21.1719 40H12.4141C12.1489 40 11.8945 39.8945 11.707 39.707L8.70703 36.707C8.31661 36.3165 8.31661 35.6835 8.70703 35.293L12.5732 31.4268C12.7307 31.2693 12.6192 31 12.3965 31H4.41406C4.1489 31 3.89453 30.8945 3.70703 30.707L0.707031 27.707C0.316606 27.3165 0.316607 26.6835 0.707031 26.293L4.64648 22.3535C4.8417 22.1583 4.8417 21.8417 4.64648 21.6465L1.41406 18.4141C0.508652 17.5086 0 16.2805 0 15C0 13.7195 0.508651 12.4914 1.41406 11.5859L12.4141 0.585938C12.7891 0.210936 13.2978 8.00463e-05 13.8281 0H17ZM20.0713 9C18.7452 9 17.4728 9.52716 16.5352 10.4648L5.85352 21.1465C5.53861 21.4615 5.76165 21.9999 6.20703 22H20.793C21.2383 22.0001 21.4613 22.5386 21.1465 22.8535L13.8535 30.1465C13.5386 30.4615 13.7616 30.9999 14.207 31H28.9287C30.2548 31 31.5272 30.4728 32.4648 29.5352L43.1465 18.8535C43.4417 18.5583 43.2642 18.0663 42.874 18.0059L42.793 18H28.207C27.7616 18 27.5386 17.4615 27.8535 17.1465L35.1465 9.85352C35.4614 9.53855 35.2384 9.00006 34.793 9H20.0713Z"
                  clip-rule="evenodd"
                  fill-rule="evenodd"
                />
              </g>
              <g transform="" id="logotype" />
            </svg>
          </div>

          {!collapsed && (
            <h1 className="text-3xl font-bold transition-all duration-300">
              <span className="text-white">Code</span>
              <span className="text-[#819595]">Sage</span>
            </h1>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="
              h-10 w-10
              rounded-xl
              bg-[#141419]
              text-[#B1B6A6]
              hover:bg-[#1C1E22]
              hover:text-white
              flex items-center justify-center
              transition-all duration-300
            "
          >
            {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
          </button>
        </div>

        <div className="border-b border-[#1C1E22]" />
      </div>

      <div className="px-3 flex flex-col gap-2">
        {!collapsed && (
          <p className="px-5 mb-3 text-xs tracking-[0.2em] text-[#696773]">
            MAIN
          </p>
        )}

        <NavLink
          to="/"
          className={({ isActive }) => `
                h-14 rounded-2xl flex items-center transition-all duration-300
                ${collapsed ? "justify-center mx-3" : "gap-4 px-5"}
                ${
                  isActive
                    ? "bg-[#363946] text-white font-medium"
                    : "text-[#B1B6A6] hover:bg-[#141419] hover:text-white"
                }
            `}
        >
          <FiHome />
          {!collapsed && "Overview"}
        </NavLink>

        <NavLink
          to="/repositories"
          className={({ isActive }) => `
            h-14 rounded-2xl flex items-center transition-all duration-300
            ${collapsed ? "justify-center mx-3" : "gap-4 px-5"}
            ${
              isActive
                ? "bg-[#363946] text-white font-medium"
                : "text-[#B1B6A6] hover:bg-[#141419] hover:text-white"
            }
        `}
        >
          <FiFolder />
          {!collapsed && "Repositories"}
        </NavLink>

        <NavLink
          to="/reviews"
          className={({ isActive }) => `
            h-14 rounded-2xl flex items-center transition-all duration-300
            ${collapsed ? "justify-center mx-3" : "gap-4 px-5"}
            ${
              isActive
                ? "bg-[#363946] text-white font-medium"
                : "text-[#B1B6A6] hover:bg-[#141419] hover:text-white"
            }
        `}
        >
          <FiFileText />
          {!collapsed && "Reviews"}
        </NavLink>

        {!collapsed && (
          <p className="px-5 mt-8 mb-3 text-xs tracking-[0.2em] text-[#696773]">
            ANALYTICS
          </p>
        )}

        <NavLink
          to="/analytics"
          className={({ isActive }) => `
            h-14 rounded-2xl flex items-center transition-all duration-300
            ${collapsed ? "justify-center mx-3" : "gap-4 px-5"}
            ${
              isActive
                ? "bg-[#363946] text-white font-medium"
                : "text-[#B1B6A6] hover:bg-[#141419] hover:text-white"
            }
        `}
        >
          <FiBarChart2 />
          {!collapsed && "Analytics"}
        </NavLink>

        <NavLink
          to="/ai-insights"
          className={({ isActive }) => `
            h-14 rounded-2xl flex items-center transition-all duration-300
            ${collapsed ? "justify-center mx-3" : "gap-4 px-5"}
            ${
              isActive
                ? "bg-[#363946] text-white font-medium"
                : "text-[#B1B6A6] hover:bg-[#141419] hover:text-white"
            }
        `}
        >
          <FiCpu />
          {!collapsed && "AI Insights"}
        </NavLink>

        {!collapsed && (
          <p className="px-5 mt-8 mb-3 text-xs tracking-[0.2em] text-[#696773]">
            SYSTEM
          </p>
        )}

        <NavLink
          to="/settings"
          className={({ isActive }) => `
            h-14 rounded-2xl flex items-center transition-all duration-300
            ${collapsed ? "justify-center mx-3" : "gap-4 px-5"}
            ${
              isActive
                ? "bg-[#363946] text-white font-medium"
                : "text-[#B1B6A6] hover:bg-[#141419] hover:text-white"
            }
        `}
        >
          <FiSettings />
          {!collapsed && "Settings"}
        </NavLink>
      </div>

      <div className="mt-auto px-6 py-8">
        {collapsed ? (
          <div className="flex justify-center">
            <div
              className="
                w-12 h-12
                rounded-full
                bg-[#819595]
                flex items-center justify-center
                text-black font-bold
              "
            >
              H
            </div>
          </div>
        ) : (
          <div
            className="
              h-16
              rounded-2xl
              bg-[#141419]
              border border-[#1C1E22]
              flex items-center gap-4
              px-4
              transition-all duration-300
            "
          >
            <div
              className="
                w-10 h-10
                rounded-full
                bg-[#819595]
                flex items-center justify-center
                text-black font-bold
              "
            >
              H
            </div>

            <div className="flex-1">
              <p className="text-white">Harsh</p>
              <p className="text-[#696773] text-sm">Free Plan</p>
            </div>

            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="
                text-red-400
                text-sm
                hover:text-red-300
                transition-all
              "
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
