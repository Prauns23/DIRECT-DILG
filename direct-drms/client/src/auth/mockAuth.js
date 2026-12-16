// DEVELOPMENT ONLY. Fake accounts so the UI can be built before the backend exists.
// Later this file is replaced by Supabase Auth, with the same four functions.
// The user list persists in localStorage; the signed-in session is kept per-tab below.
const SESSION_KEY = "direct.mock.session";
const USERS_KEY = "direct.mock.users";

// Demo credentials for trying each account state in the development UI.
const seedUsers = [
  {
    id: "u-admin",
    email: "admin@direct.test",
    password: "Admin12345",
    fullName: "Sample Admin",
    role: "ADMIN",
    status: "ACTIVE",
  },
  {
    id: "u-encoder",
    email: "encoder@direct.test",
    password: "Encoder12345",
    fullName: "Sample Encoder",
    role: "ENCODER",
    status: "ACTIVE",
  },
  {
    id: "u-pending",
    email: "pending@direct.test",
    password: "Pending12345",
    fullName: "Waiting For Approval",
    role: null,
    status: "PENDING",
  },
];

// Make mock requests feel asynchronous, like a real network call.
const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

// Read registered users from storage, falling back to the demo list if unavailable.
function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) ?? seedUsers;
  } catch {
    return seedUsers;
  }
}

// Copy a user record without its password before saving it as a session.
const withoutPassword = (user) => {
  const session = { ...user };
  delete session.password;
  return session;
};

// Check credentials and account status, then save and return a password-free session.
export async function signIn(email, password) {
  await delay();
  const user = loadUsers().find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase(),
  );
  // Same message for "no such email" and "wrong password"
  if (!user || user.password !== password) {
    throw new Error("Incorrect email or password.");
  }
  if (user.status === "PENDING") {
    throw new Error("Your account is waiting for admin approval.");
  }
  if (user.status !== "ACTIVE") {
    throw new Error(
      "This account is not active. Please contact your administrator.",
    );
  }
  const session = withoutPassword(user);
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

// Add a new pending account. New users receive no role until an admin approves them.
export async function signUp({ fullName, email, password }) {
  await delay();
  const users = loadUsers();
  if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
    throw new Error("An account with this email already exists.");
  }
  // No role is accepted from the form: new accounts are always PENDING with no role
  users.push({
    id: crypto.randomUUID(),
    email: email.trim(),
    password,
    fullName,
    role: null,
    status: "PENDING",
  });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// End the current tab's mock session.
export async function signOut() {
  sessionStorage.removeItem(SESSION_KEY);
}

// Return the current tab's saved session, or null when no valid session exists.
export async function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}
