import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authSlice";
import { toast } from "react-toastify";
import "../styles/login.css";

const Login = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((s) => s.auth);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleLogin = () => {
    if (!form.username || !form.password) {
      return toast.error("All fields required");
    }

    dispatch(loginUser(form))
      .unwrap()
      .then(() => {
        toast.success("Login Success");
        window.location.href = "/pets";
      })
      .catch(() => toast.error("Invalid credentials"));
  };

  return (
    <div className="login">
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) =>
          setForm({ ...form, username: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button onClick={handleLogin}>
        {loading ? "Loading..." : "Login"}
      </button>
    </div>
  );
};

export default Login;