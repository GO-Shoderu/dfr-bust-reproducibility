# DFR BUST Mock Interface (`ui`)

This folder contains the mock user interface for the Digital Forensic Readiness to Bust Insider Threats (DFR BUST) framework. The interface is implemented as a Vite based React application that uses `.tsx` components.

The goal of this mock interface is to illustrate how a cybersecurity analyst could interact with the framework during an insider threat investigation in a Software as a Service environment.

## 1. Requirements

To run this project you will need:

- Node.js (LTS version is recommended)
- npm (installed automatically with Node.js)

You can verify your installation with:

```bash
node -v
npm -v
```

If these commands do not return version numbers, install Node.js from the official website and try again.

## 2. Installation

From the root of the repository, change into the `ui` folder and install dependencies:

```bash
cd ui
npm install
```

This command reads `package.json` and downloads all required packages, including React, Vite, and the UI libraries used in the project.

## 3. Running the Development Server

To start the mock interface in development mode, run:

```bash
npm run dev
```

Vite will start a local development server and print an address similar to:

```text
Local:  http://localhost:xxxx/
```

Open the printed URL in your browser to view the DFR BUST mock interface.

If the port is already in use on your system, Vite may choose a different port. In that case, use the address shown in the terminal output.

### 3.1 Example Screenshot

After running `npm run dev` and opening the  URL in your browser, the interface should resemble the screenshot below:

```markdown
![DFR BUST Mock Interface](./screenshots/dfr-bust-ui.png)
```

## 4. Building the Project (Optional)

To create an optimized production build of the interface, run:

```bash
npm run build
```

This will produce a `dist` folder containing the compiled assets.

If you wish to preview the production build locally, you can add the following script to `package.json`:

```json
"preview": "vite preview"
```

Then run:

```bash
npm run build
npm run preview
```

Vite will provide a local URL where you can view the built version of the interface.

## 5. Project Structure

A simplified view of the `ui` folder is shown below:

```text
ui/
├── README.md
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── components/
    │   ├── figma/
    │   └── ui/
    ├── data/
    ├── guidelines/
    └── styles/
```

- `index.html` is the main HTML entry point used by Vite.
- `src/` contains the React components, styles, and any mock or static data.
- `src/components/ui/` contains reusable UI elements.
- `src/data/` can hold mock data used to populate the interface.
- `src/guidelines/` and `src/styles/` contain supporting files for layout and styling.

## 6. Relation to the Dissertation

This mock interface supports the proof of concept scenario described in the dissertation. It shows how:

- alerts and scores from the Detection Engine Process could be presented,
- preserved artefacts from the Evidence Archival and Preservation component could be displayed,
- analyst centric views from the Analyst and Forensic Review process could be organised,
- audit related information associated with the Audit and Documentation process could be surfaced.

The interface is intended as a demonstrative front end, not as a production deployment. It provides a visual companion to the conceptual and architectural descriptions in the thesis.
