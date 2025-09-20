import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (name.trim() && password.trim()) {
      // Store both username and password (not secure for real apps)
      localStorage.setItem("eshopUser", JSON.stringify({ name, password }));
      setUser(name);
      navigate("/");
    } else {
      alert("Please enter both username and password");
    }
  };

  return (
    <div style={{maxWidth:320,margin:"80px auto",background:"white",padding:20,borderRadius:8,textAlign:"center"}}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: 8, width: "90%", marginBottom: 10 }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: 8, width: "90%", marginBottom: 10 }}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
