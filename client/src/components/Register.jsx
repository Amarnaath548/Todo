import React, { useState } from "react";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const { register } = useContext(AuthContext);
  const navigation = useNavigate();
  const sumbit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      toast.success('Register success')
      navigation("/");
    } catch (error) {
      // alert(error.response?.data?.msg || "Register failed");
      toast.error(error || 'Register failed')
      // console.log(error.message)
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 ">
        <form onSubmit={sumbit} className="text-center border p-3 shadow rounded">
      <h2 className="mb-3">Register</h2>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />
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
        placeholder="Enter Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="btn btn-info mb-3" type="submit">Submit</button>
      <p>
        Already have an accound? <Link className="btn btn-outline-info" to="/login">Login</Link>
      </p>
    </form>
    </div>
    
  );
};

export default Register;
