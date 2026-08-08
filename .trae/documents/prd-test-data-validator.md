## 1. Product Overview
This project is a very small local demo that shows raw tabular data on a local web page and validates it with Playwright.
- Main goal: keep the code short, readable, and fully contained under `test/`
- Target user: a learner or tester who wants a simple end-to-end Playwright example using local raw data

## 2. Core Features

### 2.1 Feature Module
1. **Data Table Page**: render around 25 raw data records in a table
2. **Local Server Access**: serve the page locally and expose a URL for Playwright
3. **Automation Checks**: run 5 simple Playwright validations against the rendered table

### 2.2 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Data table page | Raw data table | Shows 25 data entries with simple fields like name, email, phone, city |
| Data table page | Summary strip | Shows record count so tests can quickly confirm all rows loaded |
| Data table page | Validation-friendly markup | Uses simple table headers and row cells for easy Playwright selectors |

## 3. Core Process
The user starts a small local server, opens the generated local URL, and Playwright runs 5 checks against the page. The checks confirm the page loads, the row count is correct, names do not contain digits, emails are not empty, and emails follow a basic format.

```mermaid
flowchart TD
    A["Prepare raw data inside test folder"] --> B["Start local server"]
    B --> C["Open local URL"]
    C --> D["Render table with 25 records"]
    D --> E["Run Playwright tests"]
    E --> F["Report pass or fail"]
```

## 4. User Interface Design
### 4.1 Design Style
- Primary colors: white background, dark text, soft blue accents
- Button style: minimal rounded button for optional refresh action
- Font and sizes: system sans-serif, small and readable table layout
- Layout style: single-page centered card with a compact table
- Icon style suggestions: none required to keep the project minimal

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Data table page | Header | Small title and short description |
| Data table page | Summary strip | Total records count |
| Data table page | Table | Clean borders, fixed headers, readable spacing |

### 4.3 Responsiveness
Desktop-first and simple enough to remain usable on smaller screens with horizontal scrolling for the table.

## 5. Constraints
- All implementation code must live under `test/`
- Keep the codebase intentionally small and avoid unnecessary files
- Use TypeScript for Playwright tests
- Use only 5 automated tests
- Use around 25 data entries
