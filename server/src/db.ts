import { Database } from "bun:sqlite";

const db = new Database("lumina.db", { create: true });

db.exec("PRAGMA journal_mode = WAL");
db.exec("PRAGMA foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    code TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('user', 'ai')),
    content TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_messages_project ON messages(project_id);
`);

export interface ProjectRow {
  id: string;
  name: string;
  code: string;
  created_at: number;
  updated_at: number;
}

export interface MessageRow {
  id: number;
  project_id: string;
  role: string;
  content: string;
  created_at: number;
}

export function getAllProjects(): ProjectRow[] {
  return db.query("SELECT * FROM projects ORDER BY updated_at DESC").all() as ProjectRow[];
}

export function getProjectById(id: string): ProjectRow | null {
  return db.query("SELECT * FROM projects WHERE id = ?").get(id) as ProjectRow | null;
}

export function getMessagesByProjectId(projectId: string): MessageRow[] {
  return db.query("SELECT * FROM messages WHERE project_id = ? ORDER BY created_at ASC").all(projectId) as MessageRow[];
}

export function insertProject(id: string, name: string): void {
  const now = Date.now();
  db.query("INSERT INTO projects (id, name, code, created_at, updated_at) VALUES (?, ?, ?, ?, ?)")
    .run(id, name, "", now, now);
}

export function updateProjectCode(id: string, code: string): void {
  const now = Date.now();
  db.query("UPDATE projects SET code = ?, updated_at = ? WHERE id = ?")
    .run(code, now, id);
}

export function updateProjectName(id: string, name: string): void {
  const now = Date.now();
  db.query("UPDATE projects SET name = ?, updated_at = ? WHERE id = ?")
    .run(name, now, id);
}

export function deleteProject(id: string): void {
  db.query("DELETE FROM projects WHERE id = ?").run(id);
}

export function insertMessage(projectId: string, role: string, content: string): number {
  const now = Date.now();
  const result = db.query("INSERT INTO messages (project_id, role, content, created_at) VALUES (?, ?, ?, ?)")
    .run(projectId, role, content, now);
  return Number(result.lastInsertRowid);
}

export default db;
