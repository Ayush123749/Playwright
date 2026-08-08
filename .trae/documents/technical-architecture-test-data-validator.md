## 1. Architecture Design
```mermaid
flowchart TD
    A["Static page in test/public"] --> B["Small Node local server in test"]
    B --> C["Browser page"]
    C --> D["Playwright TypeScript tests in test"]
```

## 2. Technology Description
- Frontend: plain HTML, CSS, and small browser-side JavaScript for table rendering
- Local server: Node.js built-in `http`, `fs`, and `path` modules
- Testing: Playwright with TypeScript
- Package manager: existing npm workspace

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Main page showing the raw data table |
| /data.json | Raw dataset used by the page |

## 4. API Definitions
No backend API layer is needed. The local server only serves static files and the JSON dataset.

### 4.1 Data Shape
```ts
type RecordItem = {
  id: number;
  name: string;
  email: string;
  phone: string;
  city: string;
};
```

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    A["HTTP request"] --> B["Node static server"]
    B --> C["index.html or data.json response"]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    RECORD_ITEM {
        number id
        string name
        string email
        string phone
        string city
    }
```

## 7. Implementation Rules
- Put all implementation files under `test/`
- Reuse the existing root Playwright installation instead of adding a second testing setup
- Update root Playwright config only if needed to point tests to `test/`
- Keep server and page code short and readable
- Prefer a single page and a single dataset file

## 8. Planned Automated Tests
1. Page opens and shows the title
2. Table renders exactly 25 rows
3. Every name value contains only letters and spaces
4. Every email value is not empty and not the string `null`
5. Every email value matches a basic email pattern
