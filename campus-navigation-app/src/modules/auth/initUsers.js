export function initUsers() {
  let users = JSON.parse(localStorage.getItem("users") || "[]");

  const hasAdmin = users.some(u => u.username === "admin");

  if (!hasAdmin) {
    users.push({
      username: "admin",
      password: "root",
      role: "admin"
    });

    localStorage.setItem("users", JSON.stringify(users));
  }
}