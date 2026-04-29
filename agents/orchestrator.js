const planner = require("./planner");
const builder = require("./builder");
const guardian = require("./guardian");
const fileService = require("../services/fileService");
const zipService = require("../services/zipService");

exports.run = async (task, io) => {
  io.emit("agent-update", { agent: "planner", status: "Planning..." });

  const plan = await planner.run(task);

  io.emit("agent-update", { agent: "builder", status: "Building project..." });

  const code = await builder.run(plan);

  io.emit("agent-update", { agent: "guardian", status: "Checking safety..." });

  const permission = await guardian.check(code);

  if (!permission.allowed) {
    return { error: "Blocked", reason: permission.reason };
  }

  const projectPath = await fileService.writeProject(code);

  io.emit("agent-update", { agent: "zip", status: "Packaging files..." });

  const zipPath = await zipService.createZip(projectPath);

  return {
    message: "Project created",
    downloadUrl: zipPath
  };
};