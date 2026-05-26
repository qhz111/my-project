export function initUsers() {
  const users = localStorage.getItem("users");

  if (!users) {
    localStorage.setItem(
      "users",
      JSON.stringify([
        { username: "admin", password: "root", role: "admin" },
        { username: "user", password: "123456", role: "user" },
      ])
    );
  }
}

export function login(username, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) return null;

  localStorage.setItem("currentUser", JSON.stringify(user));
  return user;
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser"));
}

export function logout() {
  localStorage.removeItem("currentUser");
}