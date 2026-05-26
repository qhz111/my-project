export function initUsers() {
  const users = JSON.parse(localStorage.getItem("USERS") || "[]");

  if (users.length === 0) {
    localStorage.setItem(
      "USERS",
      JSON.stringify([
        {
          username: "admin",
          password: "admin",
          role: "admin",
        },
        {
          username: "root",
          password: "root",
          role: "admin",
        },
      ])
    );
  }
}