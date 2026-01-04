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
      .then(res => res.json())
      .then(data => setGroups(data));
  }, []);

  return (
<div className="p-6 max-w-xl mx-auto">
  <h2 className="text-2xl font-semibold mb-4">My Groups</h2>

  <div className="space-y-3 mb-6">
    {groups.map(group => (
      <div
        key={group._id}
        onClick={() => navigate(`/groups/${group._id}`)}
        className="card cursor-pointer hover:bg-gray-50"
      >
        {group.name}
      </div>
    ))}
  </div>

  <CreateGroup setGroups={setGroups} />
</div>

  );
};

export default Groups;
