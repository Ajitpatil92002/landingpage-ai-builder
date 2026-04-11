import { Router } from "express";
import {
  getAllProjects,
  getProjectById,
  getMessagesByProjectId,
  insertProject,
  updateProjectCode,
  updateProjectName,
  deleteProject,
  insertMessage,
  type ProjectRow,
  type MessageRow,
} from "../db.js";

const router = Router();

function mapProject(p: ProjectRow, messages?: MessageRow[]) {
  return {
    id: p.id,
    name: p.name,
    createdAt: p.created_at,
    lastModified: p.updated_at,
    code: p.code || "",
    messages: (messages || []).map((m) => ({
      role: m.role,
      content: m.content,
      timestamp: m.created_at,
    })),
  };
}

// GET /api/projects
router.get("/projects", (_req, res) => {
  const projects = getAllProjects();
  res.json({ projects: projects.map((p) => mapProject(p)) });
});

// GET /api/projects/:id
router.get("/projects/:id", (req, res) => {
  const project = getProjectById(req.params.id);
  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  const messages = getMessagesByProjectId(project.id);
  res.json({ project: mapProject(project, messages) });
});

// POST /api/projects
router.post("/projects", (req, res) => {
  const { id, name } = req.body;
  const projectName = name || "Untitled Project";
  insertProject(id, projectName);

  const now = Date.now();
  res.json({
    project: { id, name: projectName, code: "", createdAt: now, updatedAt: now },
  });
});

// PUT /api/projects/:id
router.put("/projects/:id", (req, res) => {
  const { name, code } = req.body;

  if (name !== undefined) updateProjectName(req.params.id, name);
  if (code !== undefined) updateProjectCode(req.params.id, code);

  const project = getProjectById(req.params.id);
  res.json({ project: mapProject(project!) });
});

// DELETE /api/projects/:id
router.delete("/projects/:id", (req, res) => {
  deleteProject(req.params.id);
  res.json({ success: true });
});

// POST /api/projects/:id/messages
router.post("/projects/:id/messages", (req, res) => {
  const { role, content } = req.body;
  const now = Date.now();
  const id = insertMessage(req.params.id, role, content);
  res.json({
    message: { id, projectId: req.params.id, role, content, createdAt: now },
  });
});

export default router;
