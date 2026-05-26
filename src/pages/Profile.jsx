import React from "react";
import { useAuth } from "../context/authContext";
import { Link } from "react-router-dom";
import { User2Icon, LayoutDashboardIcon, LogOutIcon } from "lucide-react";

function Profile() {
  const { user, signOut } = useAuth();

  if (!user) return null;

  function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  return (
    <div className="max-w-lg mx-auto mt-16 px-4">
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        {/* Header banner */}
        <div className="h-24 bg-gradient-to-r from-stone-400 to-zinc-300" />

        {/* Avatar + name */}
        <div className="px-8 pb-8 -mt-10">
          <div className="size-20 rounded-full bg-gradient-to-br from-stone-500 to-zinc-400 flex items-center justify-center text-white text-3xl font-light border-4 border-white shadow">
            {capitalize(user.name?.charAt(0))}
          </div>

          <h1 className="mt-4 text-2xl font-light text-gray-800">{user.name}</h1>
          <p className="text-sm text-gray-500">{user.email}</p>
          {user.team_name && (
            <span className="inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full bg-stone-100 text-stone-600">
              Team {user.team_name}
            </span>
          )}

          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/dashboard"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-stone-50 hover:bg-stone-100 text-stone-700 transition-colors duration-200">
              <LayoutDashboardIcon size={18} />
              <span className="font-light">Dashboard</span>
            </Link>

            <button
              onClick={signOut}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors duration-200 w-full text-left">
              <LogOutIcon size={18} />
              <span className="font-light">Sign out</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
