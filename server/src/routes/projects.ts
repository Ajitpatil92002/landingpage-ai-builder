import { Router } from 'express';
import db from '../db/index.js';

const router = Router();

// GET /api/projects
router.get('/projects', (_req, res) => {
  const projects = db.prepare(
    'SELECT id, name, code, created_at as createdAt, updated_at as updatedAt FROM projects ORDER BY updated_at DESC'
  ).all();
  res.json({ projects });
});

// GET /api/projects/:id
router.get('/projects/:id', (req, res) => {
  const project = db.prepare(
    'SELECT id, name, code, created_at as createdAt, updated_at as updatedAt FROM projects WHERE id = ?'
  ).get(req.params.id);

  if (!project) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }

  const messages = db.prepare(
    'SELECT id, role, content, created_at as createdAt FROM messages WHERE project_id = ? ORDER BY created_at ASC'
  ).all(req.params.id);

  res.json({ project: { ...project, messages } });
});

// POST /api/projects
router.post('/projects', (req, res) => {
  const { id, name } = req.body;
  const now = Date.now();
  const projectName = name || 'Untitled Project';
  db.prepare(
    'INSERT INTO projects (id, name, code, created_at, updated_at) VALUES (?, ?, ?, ?, ?)'
  ).run(id, projectName, '', now, now);

  res.json({ project: { id, name: projectName, code: '', createdAt: now, updatedAt: now } });
});

// PUT /api/projects/:id
router.put('/projects/:id', (req, res) => {
  const { name, code } = req.body;
  const now = Date.now();

  if (name !== undefined) {
    db.prepare('UPDATE projects SET name = ?, updated_at = ? WHERE id = ?').run(name, now, req.params.id);
  }
  if (code !== undefined) {
    db.prepare('UPDATE projects SET code = ?, updated_at = ? WHERE id = ?').run(code, now, req.params.id);
  }

  const project = db.prepare(
    'SELECT id, name, code, created_at as createdAt, updated_at as updatedAt FROM projects WHERE id = ?'
  ).get(req.params.id);
  res.json({ project });
});

// DELETE /api/projects/:id
router.delete('/projects/:id', (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// POST /api/projects/:id/messages
router.post('/projects/:id/messages', (req, res) => {
  const { role, content } = req.body;
  const now = Date.now();
  const result = db.prepare(
    'INSERT INTO messages (project_id, role, content, created_at) VALUES (?, ?, ?, ?)'
  ).run(req.params.id, role, content, now);

  res.json({ message: { id: result.lastInsertRowid, projectId: req.params.id, role, content, createdAt: now } });
});

export default router;
