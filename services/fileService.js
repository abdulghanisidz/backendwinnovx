const fs = require("fs");
const path = require("path");

exports.writeProject = async (code) => {
  const dir = path.join(__dirname, "../temp/projects/project1");

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  code.files.forEach(file => {
    fs.writeFileSync(path.join(dir, file.name), file.content);
  });

  return dir;
};