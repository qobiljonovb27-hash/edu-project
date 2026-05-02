import { teachersDatabase } from "./teachersData.js";

const normalize = (text) =>
  text
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const generateUsername = (name, surname) =>
  `${normalize(name)}_${normalize(surname)}`;
const generatePassword = (name) => `${normalize(name)}2024`;

console.log("=== Teacher Credential Generator ===\n");
console.log("Pattern:");
console.log("  username = firstname_surname");
console.log("  password = firstname2024\n");
console.log("Generated credentials for all teachers:\n");

teachersDatabase.forEach((teacher) => {
  const username = generateUsername(teacher.name, teacher.surname);
  const password = generatePassword(teacher.name);
  const matchText =
    teacher.username === username && teacher.password === password
      ? "(matches current data)"
      : "(current data differs)";

  console.log(`${teacher.name} ${teacher.surname}`);
  console.log(`  username: ${username}`);
  console.log(`  password: ${password} ${matchText}\n`);
});

console.log("Use this script whenever you add a new teacher name.");
