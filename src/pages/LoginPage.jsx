// src/pages/LoginPage.jsx
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { AuthContext } from "../AuthContext";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const [u, setU] = useState("");
  const [p, setP] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(u, p);
      window.location.href = "/";
    } catch (err) {
      toast.error("Login failed. Check username/password.");
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gray-100">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-lg font-semibold mb-4">Login</h2>
        <input className="w-full border rounded p-2 mb-3" placeholder="Username" value={u} onChange={(e)=>setU(e.target.value)} />
        <input className="w-full border rounded p-2 mb-4" placeholder="Password" type="password" value={p} onChange={(e)=>setP(e.target.value)} />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
      </form>
    </div>
  );
}
