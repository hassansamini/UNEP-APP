import { addStaff } from "./api";

export default function StaffForm({ reload }) {
  const submit = async () => {
    await addStaff({
      indexnumber: "ST001",
      fullnames: "Jane Doe",
      email: "jane@mail.com",
      currentlocation: "Accra",
      education: "Degree",
      dutystation: "HQ",
      remote_available: 1,
      software: "PHP",
      software_level: "Advanced",
      language: "English",
      responsibility_level: "Senior"
    });
    reload();
  };

  return <button onClick={submit}>Add Staff</button>;
}
