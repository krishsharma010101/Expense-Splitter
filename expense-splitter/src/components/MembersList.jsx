import React from "react";
import PromoteButton from "../components/PromoteButton";

const MembersList = ({ setMembers, members, userId, groupId }) => {
  if (!Array.isArray(members)) return null;

  const isAdmin = members.some(
    m => m.userId && m.userId._id === userId && m.role === "admin"
  );

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-800">Group Members</h3>

      {members.map(m => {
        if (!m.userId) return null;

        const isSelf = m.userId._id === userId;

        return (
          <div
            key={m.userId._id || m._id}
            className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm border"
          >
            <div>
              <p className="font-medium text-gray-900">
                {m.userId.name || "Unknown User"}
                {isSelf && <span className="text-sm text-gray-500 ml-1">(You)</span>}
              </p>

              <span
                className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full ${
                  m.role === "admin"
                    ? "bg-violet-100 text-violet-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {m.role}
              </span>
            </div>

            {isAdmin && m.role === "member" && !isSelf && (
              <PromoteButton
                groupId={groupId}
                userId={m.userId._id}
                setMembers={setMembers}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MembersList;
