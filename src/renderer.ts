type Note = {
  id: string;
  title: string;
  url: string;
  summary: string;
  nextStep: string;
  tags: string[];
  updatedAt: number;
};

const notes: Note[] = [
  {
    id: crypto.randomUUID(),
    title: 'Sign-in entry page',
    url: 'https://www.va.gov/sign-in/',
    summary: 'Entry point for authentication options.',
    nextStep: 'Select identity provider and continue.',
    tags: ['auth', 'entry'],
    updatedAt: Date.now()
  },
  {
    id: crypto.randomUUID(),
    title: 'Benefits overview',
    url: 'https://www.va.gov/disability/',
    summary: 'Overview page for disability-related benefits.',
    nextStep: 'Navigate to eligibility or apply flow.',
    tags: ['benefits', 'disability'],
    updatedAt: Date.now() - 1000 * 60 * 10
  }
];

let selectedId: string | null = notes[0]?.id ?? null;
let searchTerm = '';

function smartSummary(note: Omit<Note, 'id' | 'updatedAt'>): string {
  const path = safeUrlPath(note.url);
  const tagText = note.tags.length > 0 ? `Tags: ${note.tags.join(', ')}.` : 'No tags.';
  return `${note.title} relates to ${path}. ${tagText} Next: ${note.nextStep || 'No next step provided.'}`;
}

function safeUrlPath(value: string): string {
  try {
    const parsed = new URL(value);
    return parsed.pathname || '/';
  } catch {
    return 'an unknown path';
  }
}

function filteredNotes(): Note[] {
  const term = searchTerm.trim().toLowerCase();
  return [...notes]
    .filter((note) => {
      if (!term) return true;
      const haystack = [
        note.title,
        note.url,
        note.summary,
        note.nextStep,
        note.tags.join(' ')
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    })
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

function getSelectedNote(): Note | undefined {
  return notes.find((note) => note.id === selectedId);
}

function upsertNote(input: Omit<Note, 'id' | 'updatedAt'>, id?: string): void {
  if (id) {
    const existing = notes.find((note) => note.id === id);
    if (existing) {
      existing.title = input.title;
      existing.url = input.url;
      existing.summary = input.summary;
      existing.nextStep = input.nextStep;
      existing.tags = input.tags;
      existing.updatedAt = Date.now();
      return;
    }
  }

  notes.unshift({
    id: crypto.randomUUID(),
    updatedAt: Date.now(),
    ...input
  });
}

function deleteSelectedNote(): void {
  if (!selectedId) return;
  const index = notes.findIndex((note) => note.id === selectedId);
  if (index >= 0) {
    notes.splice(index, 1);
    selectedId = notes[0]?.id ?? null;
  }
}

function exportNotes(): string {
  return JSON.stringify(notes, null, 2);
}

function render(): void {
  document.body.innerHTML = `
    <div style="font-family: Arial, sans-serif; height: 100vh; display: grid; grid-template-columns: 320px 1fr;">
      <aside style="border-right: 1px solid #d0d7de; padding: 16px; overflow: auto; background: #f8fafc;">
        <h2 style="margin-top: 0;">${window.appInfo.name}</h2>
        <p style="color: #475569; font-size: 14px;">Organize VA website page flows</p>
        <input id="search" placeholder="Search notes..." value="${escapeHtml(searchTerm)}" style="width: 100%; padding: 10px; margin-bottom: 12px; box-sizing: border-box;" />
        <button id="new-note" style="width: 100%; padding: 10px; margin-bottom: 12px;">New Note</button>
        <div id="note-list" style="display: flex; flex-direction: column; gap: 8px;">
          ${filteredNotes()
            .map((note) => {
              const active = note.id === selectedId;
              return `
                <button data-note-id="${note.id}" style="text-align: left; padding: 10px; border: 1px solid ${active ? '#2563eb' : '#cbd5e1'}; background: ${active ? '#dbeafe' : '#ffffff'}; border-radius: 6px; cursor: pointer;">
                  <div style="font-weight: 600; margin-bottom: 4px;">${escapeHtml(note.title)}</div>
                  <div style="font-size: 12px; color: #475569;">${escapeHtml(note.url)}</div>
                </button>
              `;
            })
            .join('')}
        </div>
      </aside>
      <main style="padding: 20px; overflow: auto;">
        ${renderEditor()}
      </main>
    </div>
  `;

  bindEvents();
}

function renderEditor(): string {
  const note = getSelectedNote();
  const exportData = escapeHtml(exportNotes());

  if (!note) {
    return `
      <div>
        <h2>No note selected</h2>
        <p>Create a new note to begin mapping a VA website page flow.</p>
        <h3>Export Preview</h3>
        <textarea style="width: 100%; height: 220px; box-sizing: border-box;">${exportData}</textarea>
      </div>
    `;
  }

  return `
    <div>
      <h2 style="margin-top: 0;">Edit Flow Note</h2>
      <form id="note-form" style="display: grid; gap: 12px; max-width: 800px;">
        <input type="hidden" id="note-id" value="${note.id}" />
        <label>
          <div style="margin-bottom: 4px; font-weight: 600;">Title</div>
          <input id="title" value="${escapeHtml(note.title)}" style="width: 100%; padding: 10px; box-sizing: border-box;" />
        </label>
        <label>
          <div style="margin-bottom: 4px; font-weight: 600;">URL</div>
          <input id="url" value="${escapeHtml(note.url)}" style="width: 100%; padding: 10px; box-sizing: border-box;" />
        </label>
        <label>
          <div style="margin-bottom: 4px; font-weight: 600;">Summary</div>
          <textarea id="summary" style="width: 100%; min-height: 100px; padding: 10px; box-sizing: border-box;">${escapeHtml(note.summary)}</textarea>
        </label>
        <label>
          <div style="margin-bottom: 4px; font-weight: 600;">Next Step</div>
          <input id="nextStep" value="${escapeHtml(note.nextStep)}" style="width: 100%; padding: 10px; box-sizing: border-box;" />
        </label>
        <label>
          <div style="margin-bottom: 4px; font-weight: 600;">Tags (comma separated)</div>
          <input id="tags" value="${escapeHtml(note.tags.join(', '))}" style="width: 100%; padding: 10px; box-sizing: border-box;" />
        </label>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button type="submit" style="padding: 10px 14px;">Save Note</button>
          <button type="button" id="generate-summary" style="padding: 10px 14px;">Generate Smart Summary</button>
          <button type="button" id="delete-note" style="padding: 10px 14px;">Delete Note</button>
        </div>
      </form>
      <section style="margin-top: 24px;">
        <h3>Export Preview</h3>
        <textarea readonly style="width: 100%; height: 220px; box-sizing: border-box;">${exportData}</textarea>
      </section>
    </div>
  `;
}

function bindEvents(): void {
  const search = document.getElementById('search') as HTMLInputElement | null;
  search?.addEventListener('input', () => {
    searchTerm = search.value;
    render();
  });

  const newNoteButton = document.getElementById('new-note');
  newNoteButton?.addEventListener('click', () => {
    const newNote: Omit<Note, 'id' | 'updatedAt'> = {
      title: 'New VA Flow Note',
      url: 'https://www.va.gov/',
      summary: 'Add a summary for this page in the flow.',
      nextStep: 'Describe the next user action.',
      tags: ['va']
    };
    upsertNote(newNote);
    selectedId = notes[0]?.id ?? null;
    render();
  });

  document.querySelectorAll('[data-note-id]').forEach((element) => {
    element.addEventListener('click', () => {
      const id = (element as HTMLElement).dataset.noteId;
      if (id) {
        selectedId = id;
        render();
      }
    });
  });

  const form = document.getElementById('note-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const id = (document.getElementById('note-id') as HTMLInputElement).value;
    const title = (document.getElementById('title') as HTMLInputElement).value.trim();
    const url = (document.getElementById('url') as HTMLInputElement).value.trim();
    const summary = (document.getElementById('summary') as HTMLTextAreaElement).value.trim();
    const nextStep = (document.getElementById('nextStep') as HTMLInputElement).value.trim();
    const tags = (document.getElementById('tags') as HTMLInputElement).value
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    upsertNote({ title, url, summary, nextStep, tags }, id);
    selectedId = id;
    render();
  });

  const generateSummaryButton = document.getElementById('generate-summary');
  generateSummaryButton?.addEventListener('click', () => {
    const title = (document.getElementById('title') as HTMLInputElement).value.trim();
    const url = (document.getElementById('url') as HTMLInputElement).value.trim();
    const nextStep = (document.getElementById('nextStep') as HTMLInputElement).value.trim();
    const tags = (document.getElementById('tags') as HTMLInputElement).value
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    const generated = smartSummary({
      title,
      url,
      summary: '',
      nextStep,
      tags
    });

    const summaryField = document.getElementById('summary') as HTMLTextAreaElement;
    summaryField.value = generated;
  });

  const deleteButton = document.getElementById('delete-note');
  deleteButton?.addEventListener('click', () => {
    deleteSelectedNote();
    render();
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', render);
