import fs from "fs";

const filePath = "./src/data/teachersData.js";
let content = fs.readFileSync(filePath, "utf8");

// Replace pattern: find "phone": "...", followed by either newline/spaces and "active": true or "active": true
// and add school field between phone and active
content = content.replace(
  /phone: "([^"]+)",\s+(active: true,)/g,
  'phone: "$1",\n    school: "Maktab #320",\n    $2',
);

fs.writeFileSync(filePath, content, "utf8");
console.log("✅ School field added to all teachers");
