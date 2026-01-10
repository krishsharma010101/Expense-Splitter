import { useEffect, useState } from "react";
import CreateGroup from "../components/CreateGroup";
import { useNavigate } from "react-router-dom";

const Groups = () => {
  const [groups, setGroups] = useState([]);
  const navigate = useNavigate();

useEffect(() => {
  fetch("http://localhost:5000/api/groups", {
    headers: {
      Authorization: localStorage.getItem("token")
    }
  })
    .then(res => {
      if (!res.ok) throw new Error("Unauthorized");
      return res.json();
    })
    .then(data => {
      if (Array.isArray(data)) setGroups(data);
      else setGroups([]);
    })
    .catch(err => {
      console.error(err);
      setGroups([]);
    });
}, []);


  return (
  <div className="max-w-xl mx-auto mt-10 card">

    <h2 className="text-2xl font-semibold mb-1 text-slate-100">My Groups</h2>
    <p className="text-sm text-slate-400 mb-5">Select a group to view expenses</p>

    {groups.length === 0 && (
      <div className="text-center text-slate-400 py-6">
        No groups yet. Create one below 👇
      </div>
    )}

    <div className="space-y-3 mb-6">
      {groups.map(group => (
        <div
          key={group._id}
          onClick={() => navigate(`/groups/${group._id}`)}
          className="flex justify-between items-center
                     bg-slate-800 border border-slate-700
                     p-4 rounded-xl cursor-pointer
                     hover:bg-slate-700 hover:scale-[1.01]
                     transition-all"
        >
          <span className="text-slate-100 font-medium">{group.name}</span>
          <span className="text-slate-400 text-sm">›</span>
        </div>
      ))}
    </div>

    <hr className="border-slate-700 my-6" />

    <CreateGroup setGroups={setGroups} />
  </div>
);

};

export default Groups;
