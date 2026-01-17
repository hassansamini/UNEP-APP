const API = "http://localhost/backend/";

export const login = (data) =>
  fetch(API + "auth.php", {
    method: "POST",
    body: JSON.stringify(data)
  }).then(r => r.json());

export const getStaff = () =>
  fetch(API + "staff.php").then(r => r.json());

export const addStaff = (data) =>
  fetch(API + "staff.php", {
    method: "POST",
    body: JSON.stringify(data)
  });
