# oddball-code-challenge-repo-1787851009399-sampson-ai-engineer

# AI Engineer Coding Challenge

## Problem Description
Bryce, this coding challenge is designed for an **ai engineer** position and is scoped for an **intermediate level** candidate. You will build a lightweight Windows desktop note-taking application that helps VA website users organize page flows while browsing and documenting navigation paths.

The application should let a user create, edit, delete, search, and export structured notes about VA website page flows. Each note should represent a page-flow item such as a page name, URL, summary, next step, and tags. Since this is for an ai engineer position, the challenge also includes a small AI-oriented utility: generate a simple heuristic summary of a page-flow note from its content using deterministic logic (no external API required).

This challenge is intended to be completable in **90 minutes**. The starter project provides a working Electron + TypeScript desktop application with a small in-memory data layer and utility helpers. Your task is to extend it into a usable workflow tool for VA website page-flow organization.

## Requirements
Implement the following features:

1. **Windows desktop app behavior**
   - Use the provided Electron starter project.
   - The app should run as a desktop note-taking application.

2. **Page-flow note management**
   - Users can create a new note.
   - Users can edit an existing note.
   - Users can delete a note.
   - Each note must support:
     - `title`
     - `url`
     - `summary`
     - `nextStep`
     - `tags` (comma-separated input is acceptable)

3. **VA website flow organization**
   - Notes should be clearly presented as steps or flow items for VA website users.
   - Display notes in a list sorted by most recently updated.

4. **Search/filtering**
   - Add a search input that filters notes by title, URL, summary, or tags.

5. **Export capability**
   - Add a way to export all notes as JSON.
   - Export can be shown in a text area, saved to a local file, or copied to clipboard.

6. **AI-oriented utility behavior**
   - Add a deterministic “smart summary” or “flow insight” helper using local logic only.
   - Example: auto-generate a concise summary from title, URL path, tags, and next step.
   - Do not use external AI APIs.

7. **Code quality**
   - Keep the implementation clean, readable, and modular.
   - You may add files, but you should build from the provided starter files.

## Technical Specifications
- Language: TypeScript
- Runtime/Desktop Framework: Electron
- UI: Plain HTML/CSS/DOM APIs or lightweight TypeScript-based rendering
- Storage: In-memory is acceptable for this exercise; optional local persistence is a bonus
- External AI services: Not required and should not be necessary
- Keep technologies relevant to the **ai engineer** role and the requested desktop application scope

### Provided Starter Files
The starter project includes:
- `package.json`
- `tsconfig.json`
- `src/main.ts`
- `src/preload.ts`
- `src/renderer.ts`

You may modify these files and add new ones as needed.

## Evaluation Criteria
Your submission will be evaluated on:

1. **Correctness**
   - Required note-taking and flow-management features work as expected.

2. **Product thinking**
   - The app is useful for VA website users organizing page flows.
   - The UI supports quick note capture and review.

3. **AI engineer alignment**
   - The heuristic summary/insight feature is thoughtfully implemented.
   - Logic is structured in a way that reflects practical AI-adjacent engineering skills.

4. **Code quality**
   - Readable TypeScript
   - Good separation of concerns
   - Reasonable naming and maintainability

5. **Desktop app usability**
   - Smooth interaction flow
   - Clear presentation of notes and actions

6. **Time-scope fit**
   - Solution is appropriately scoped for a 90-minute exercise.

## Submission Instructions
- Submit the completed project as a zip file or repository.
- Include any added files needed to run the application.
- Ensure the project starts with:
  - `npm install`
  - `npm run dev`
- If you make tradeoffs due to time, briefly document them in a short notes file or README addendum.
- Please keep the app runnable and focused on the requested Windows desktop note-taking use case for VA website page-flow organization.