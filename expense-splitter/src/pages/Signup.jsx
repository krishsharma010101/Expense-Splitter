import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    if (!res.ok) return alert(data.msg);

    alert("Signup successful");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="bg-slate-800 w-full max-w-sm p-6 rounded-xl shadow border border-slate-700">

        <h2 className="text-2xl font-semibold text-center mb-6 text-slate-100">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Username"
            value={name}
            onChange={e => setName(e.target.value)}
            className="input"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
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
            Signup
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-slate-400">
          Already have an account?{" "}
          <NavLink to="/login" className="text-violet-400 hover:underline">
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Signup;
