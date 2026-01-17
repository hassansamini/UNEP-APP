export default function StaffList({ staff }) {
  return (
    <div>
      <h3>Staff List</h3>
      <ul>
        {staff.map(s => (
          <li key={s.id}>
            {s.indexnumber} | {s.fullnames} | {s.email} | {s.currentlocation}
          </li>
        ))}
      </ul>
    </div>
  );
}
