// src/services/auth.js

// Hardcoded users (you can edit these later)
const users = [
  { id: 1, username: 'user1', password: 'pass1', name: 'Alex' },
  { id: 2, username: 'user2', password: 'pass2', name: 'Jordan' },
  { id: 3, username: 'user3', password: 'pass3', name: 'Casey' },
];

export const login = (username, password) => {
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  
  if (user) {
    const { password, ...userWithoutPassword } = user;
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    return { success: true, user: userWithoutPassword };
  }
  
  return { success: false, error: 'Invalid credentials' };
};

export const logout = () => {
  localStorage.removeItem('currentUser');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};