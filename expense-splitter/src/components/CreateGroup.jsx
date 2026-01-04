import { useState } from "react";

const CreateGroup = ({ setGroups }) => {
  const [name, setName] = useState("");

  const createGroup = async () => {
    const res = await fetch("http://localhost:5000/api/groups", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token")
      },
      body: JSON.stringify({ name })
    });

    const group = await res.json();
    setGroups(prev => [...prev, group]);
    setName("");
  };

  return (
<>
  <input
    className="input mb-2"
    placeholder="Group name"
    value={name}
    onChange={e => setName(e.target.value)}
  />
  <button onClick={createGroup} className="button w-full">
    Create Group
  </button>
</>

  );
};

export default CreateGroup;