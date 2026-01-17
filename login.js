import { login } from "./api";

export default function Login({ setAuth }) {
  const submit = async () => {
    const res = await login({
      username: "admin",
      password: "admin123"
    });
    if (res.success) setAuth(true);
  };

  return (
    <div>
      <h2>Admin Login</h2>
      <button onClick={submit}>Login</button>
    </div>
  );
}
