import { useState , useEffect } from "react"


const AddMember = ({ groupId , setMembers}) => {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!query){ 
      setUsers([]);
      return;}

    fetch(`http://localhost:5000/api/users/search?q=${query}`, {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    })
      .then(res => res.json())
      .then(setUsers);
  }, [query]);

  const addMember = async (userId) => {
    const res = await fetch(`http://localhost:5000/api/groups/${groupId}/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token")
      },
      body: JSON.stringify({ userId })
    });
     const updatedMembers = await res.json();
  if (!res.ok) {
   
    alert(updatedMembers.msg);
    return; 
  }
    setMembers(updatedMembers); 
    console.log("UPDATED MEMBERS:", updatedMembers);
    setQuery("");
    setUsers([]);
  };

  
  return (
  <>
    <input
      className="input mb-3"
      placeholder="Search user"
      value={query}
      onChange={e => setQuery(e.target.value)}
    />

    <div className="space-y-2">
      {users.map(user => (
        <div key={user._id}
          className="flex justify-between items-center
                     bg-slate-800 border border-slate-700
                     p-2 rounded-md"
        >
          <span className="text-slate-100">{user.name}</span>

          <button onClick={() => addMember(user._id)}
            className="px-3 py-1 rounded-md bg-violet-600 hover:bg-violet-700
                       text-white text-sm transition"
          >
            Add
          </button>
        </div>
      ))}
    </div>
  </>
);

};

export default AddMember;
