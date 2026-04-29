const archiver = require("archiver");
const fs = require("fs");
const path = require("path");

exports.createZip = async (folderPath) => {
  const zipPath = path.join(folderPath, "project.zip");
  const output = fs.createWriteStream(zipPath);
  const archive = archiver("zip");

  archive.pipe(output);
  archive.directory(folderPath, false);
  await archive.finalize();

  return zipPath;
};