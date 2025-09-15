import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      toast.success('Login success')
      navigate("/");
    } catch (error) {
      // console.log(error)
      toast.error(error.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 ">
        <form onSubmit={submit} className="text-center border p-3 shadow rounded">
      <h2 className="mb-3">Login</h2>
      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Enter password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button className="btn btn-info mb-3" type="submit">Submit</button>
      <p>Don't have an account? <Link className="btn btn-outline-info" to='/register'>Register</Link></p>
    </form>
    </div>
    
  );
};

export default Login;
