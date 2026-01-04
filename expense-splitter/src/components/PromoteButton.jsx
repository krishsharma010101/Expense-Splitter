import React from "react";

const PromoteButton = ({ groupId, userId , setMembers }) => {
  const promote = async () => {
   const res = await fetch(`http://localhost:5000/api/groups/${groupId}/promote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token")
      },
      body: JSON.stringify({ userId })
    });

    alert("User promoted to admin");
    const updatedMembers = await res.json();
    setMembers(updatedMembers);
  };
  
  return <button onClick={promote} className="button">Make Admin</button>;
};
export default PromoteButton;