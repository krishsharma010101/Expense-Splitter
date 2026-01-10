import { useState } from "react";
import { useNavigate, Navigate, NavLink } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  if (localStorage.getItem("token")) {
    return <Navigate to="/groups" />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password })
    });

    const data = await res.json();
    if (!res.ok) return alert(data.msg);

    localStorage.setItem("token", data.token);
    localStorage.setItem("userId", data.userId);
    localStorage.setItem("name", data.name);

    navigate("/groups");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="bg-slate-800 w-full max-w-sm p-6 rounded-xl shadow border border-slate-700">

        <h2 className="text-2xl font-semibold text-center mb-6 text-slate-100">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Username"
            value={name}
            onChange={e => setName(e.target.value)}
            className="input"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="input"
          />

          <button type="submit" className="btn-primary">
            Login
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-slate-400">
          Don't have an account?{" "}
          <NavLink to="/signup" className="text-violet-400 hover:underline">
            Create one
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
