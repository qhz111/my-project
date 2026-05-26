export function login(username, password) {
  const users = JSON.parse(localStorage.getItem("USERS") || "[]");

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) return null;

  localStorage.setItem("CURRENT_USER", JSON.stringify(user));
  return user;
}

export function register(username, password) {
  const users = JSON.parse(localStorage.getItem("USERS") || "[]");

  if (users.find((u) => u.username === username)) {
    return { error: "用户已存在" };
  }

  const newUser = { username, password, role: "user" };

  users.push(newUser);
  localStorage.setItem("USERS", JSON.stringify(users));

  return newUser;
}

export function logout() {
  localStorage.removeItem("CURRENT_USER");
}

export function getUser() {
  return JSON.parse(localStorage.getItem("CURRENT_USER"));
}