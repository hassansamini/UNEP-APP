import { useEffect, useState } from "react";
import Login from "./Login";
import StaffForm from "./StaffForm";
import StaffList from "./StaffList";
import { getStaff } from "./api";

export default function App() {
  const [auth, setAuth] = useState(false);
  const [staff, setStaff] = useState([]);

  const load = async () => setStaff(await getStaff());

  useEffect(() => {
    if (auth) load();
  }, [auth]);

  if (!auth) return <Login setAuth={setAuth} />;

  return (
    <>
      <StaffForm reload={load} />
      <StaffList staff={staff} />
    </>
  );
}
