import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();

    const res = await axios.post("http://localhost:5000/api/login", form, { withCredentials: true });

    if (res.data.user) {
      localStorage.setItem("login", true);
      navigate("/dashboard");
    } else {
      alert(res.data.message);
    }
  };

  return (
    <div className="container mt-3">

      <h2>Login page</h2>
      <p>Your login credentials are safe  with us...</p>

      <form onSubmit={submit}>
        <input name="email" onChange={change} className="form-control mb-2" placeholder="Enter email"/>
        <input name="password" type="password" onChange={change} className="form-control mb-2" placeholder="Enter password" />

        <button className="btn btn-success">Login Here</button>
      </form>

    </div>
  );
}

export default Login;