# Davan C Reddy — Personal Portfolio

Source export of Sites version 14 (commit 2e3051adceb5b7f3a03fd44a28c2d1e4c4f58644).

## Run locally on Windows
1. Extract this ZIP and open the extracted folder in VS Code.
2. Open the integrated terminal (Ctrl + backtick), in that folder.
3. If Python 3 is installed, run:
   ```powershell
   py -m http.server 8000 --directory dist
   ```
   Or, on macOS/Linux:
   ```sh
   python3 -m http.server 8000 --directory dist
   ```
4. Open http://localhost:8000/ in your browser.
5. Edit the files and refresh the page. Ctrl+C stops the server.

Alternatively use the VS Code Live Server extension, opening dist/index.html.
No npm install, compilation, or API key is required.

## File guide
- dist/index.html: main layout and page content
- dist/style.css: core design, animations and responsive styling
- dist/data.js: project and profile data
- dist/app.js: main interactions and command palette
- dist/atlas-data.js: knowledge-map data and connections
- dist/atlas.js, dist/atlas.css: interactive atlas, assistant and recruiter tools
- dist/showcase.js, dist/showcase.css: project showcase and case-study interactions
- dist/github-snapshot.js: stored GitHub activity data
- dist/*.png: brand images
- dist/Davan_C_Reddy_Resume.pdf: downloadable resume
- dist/classic/: retained earlier layout, no longer linked in the main footer
- .openai/hosting.json: original Sites deployment configuration (not needed locally)

The assistant and recruiter tools run in the browser; there is no live model backend.
Links to external sites and hosted certificates need internet access.
The files include your professional contact details and resume; review those before
making any local copy public. Editing this ZIP locally does not update the hosted site.
The source files are unchanged from the saved repository; this README was added
only for the export. Git history and authentication credentials are not packaged.
