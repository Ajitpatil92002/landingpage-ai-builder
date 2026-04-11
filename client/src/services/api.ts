import { Project, ChatMessage } from '../types';

const API_BASE = '/api';

// --- Projects ---

export async function fetchProjects(): Promise<Project[]> {
  const res = await fetch(`${API_BASE}/projects`);
  const data = await res.json();
  return data.projects.map(mapProjectFromApi);
}

export async function fetchProject(id: string): Promise<Project> {
  const res = await fetch(`${API_BASE}/projects/${id}`);
  const data = await res.json();
  return mapProjectFromApi(data.project);
}

export async function createProject(id: string, name: string): Promise<Project> {
  const res = await fetch(`${API_BASE}/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, name }),
  });
  const data = await res.json();
  return mapProjectFromApi(data.project);
}

export async function updateProjectCode(id: string, code: string): Promise<void> {
  await fetch(`${API_BASE}/projects/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code }),
  });
}

export async function deleteProject(id: string): Promise<void> {
  await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
}

// --- Messages ---

export async function addMessage(projectId: string, role: string, content: string): Promise<void> {
  await fetch(`${API_BASE}/projects/${projectId}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role, content }),
  });
}

// --- AI Generation (SSE streaming) ---

export async function* streamGenerate(prompt: string, currentHtml?: string): AsyncGenerator<string> {
  const res = await fetch(`${API_BASE}/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, currentHtml }),
  });

  if (!res.ok) {
    throw new Error(`Generation failed: ${res.statusText}`);
  }

  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let accumulated = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    // Parse SSE events (split by double newline)
    const events = buffer.split('\n\n');
    buffer = events.pop() || ''; // Keep incomplete event in buffer

    for (const event of events) {
      for (const line of event.split('\n')) {
        if (!line.startsWith('data: ')) continue;
        const data = line.slice(6);

        if (data === '[DONE]') return;

        try {
          const parsed = JSON.parse(data);
          accumulated += parsed.text;
          const clean = accumulated.replace(/```html/g, '').replace(/```/g, '');
          yield clean;
        } catch {
          // Skip malformed JSON
        }
      }
    }
  }
}

// --- Mapper ---

function mapProjectFromApi(p: any): Project {
  return {
    id: p.id,
    name: p.name,
    createdAt: p.createdAt || p.created_at,
    lastModified: p.updatedAt || p.updated_at,
    code: p.code || '',
    messages: (p.messages || []).map((m: any) => ({
      role: m.role,
      content: m.content,
      timestamp: m.createdAt || m.created_at,
    })),
    previewData: p.code ? { html: p.code } : null,
  };
}
