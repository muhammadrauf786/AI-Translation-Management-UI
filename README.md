# AI Translation Management UI

A powerful localization tool for frontend teams. Stop manually editing massive `en.json` i18n files. Upload your base JSON file, and the AI will bulk-translate every key into 5 target languages (ES, FR, DE, JA, ZH) while preserving your keys and {{interpolation_variables}}. Review the output in an AG Grid data table, edit manually if needed, and export a zip or raw JSON files.

## Features
- **Batch AI Translation:** Instantly generates translations for multiple target languages in one API call.
- **Interpolation Safe:** Strict LLM instructions ensure `{{name}}` or `{count}` placeholders are not translated.
- **AG Grid Editor:** A spreadsheet-like interface (`ag-grid-react`) for easy review and inline editing of translations.
- **Client-Side JSON Parsing:** Securely reads local files via HTML5 File API.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
