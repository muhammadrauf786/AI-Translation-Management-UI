# Product Requirements Document (PRD)

**Project Title:** AI Translation Management UI
**Category:** React/Next.js - Web Applications
**Target Audience:** Globalization Teams, Frontend Developers.

## 1. Executive Summary & Objective
Managing `i18n.json` files for Next.js apps is a nightmare. The "AI Translation Management UI" is a visual dashboard. The user uploads their `en.json` file. The UI displays all the keys. With one click, the LLM translates the entire file into 5 target languages simultaneously, maintaining the JSON structure. The user can edit individual keys before downloading the new `.json` files.

## 2. Core Features & Capabilities
- **File Parsing:** Uses HTML5 File API to read uploaded JSON files securely in the browser.
- **Batch Translation:** A Next.js API route that loops through the target languages (e.g., ES, FR, DE, JA, ZH) and uses the LLM to translate the JSON values while leaving the JSON keys intact.
- **Data Grid Editing:** Uses `ag-grid-react` or similar to display the English source next to the translated columns for quick human review.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Internal Tooling / Data Grid.
- **Dependencies:** `openai`, `ag-grid-react`.

### 3.1 Required Directory Structure
```text
AI_Translation_Management_UI/
├── AI_Translation_Management_UI_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/translate/route.ts
├── components/
│   ├── FileUploader.tsx
│   ├── TranslationGrid.tsx
│   └── ExportButton.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Localization Tooling" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup AI Translation Management UI`.
  - **Commit 2:** Message: `Add ag-grid-react for visual JSON editing`.
  - **Commit 3:** Message: `Integrate LLM batch translation logic and JSON export`.

## 5. Security & Edge Cases
- **Interpolation Variables:** Translations often contain variables like `Hello {{name}}`. The LLM prompt MUST include strict instructions NOT to translate any text inside `{{}}` or `{}` brackets, otherwise the frontend application using the file will throw runtime interpolation errors.
