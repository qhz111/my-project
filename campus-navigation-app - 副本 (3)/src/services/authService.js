const USER_KEY = "users";
const TOKEN_KEY = "token";

/* 获取所有用户 */
export const getUsers = () => {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : [];
};

/* 注册 */
export const registerUser = (user) => {
  const list = getUsers();
  const exists = list.find((u) => u.username === user.username);
  if (exists) return { success: false, msg: "用户名已存在" };

  list.push(user);
  localStorage.setItem(USER_KEY, JSON.stringify(list));

  return { success: true };
};

/* 登录 */
export const loginUser = ({ username, password }) => {
  const users = getUsers();
  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) return { success: false };

  localStorage.setItem(TOKEN_KEY, JSON.stringify(user));
  return { success: true, user };
};

export const getCurrentUser = () => {
  const raw = localStorage.getItem(TOKEN_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const logoutUser = () => {
  localStorage.removeItem(TOKEN_KEY);
};