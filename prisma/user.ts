export const users = Array.from({ length: 100 }, (_, i) => ({
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
}));

console.log(users);
