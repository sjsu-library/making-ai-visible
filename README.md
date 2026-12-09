# Making AI Visible: An Adaptable Toolkit using Google Sheets and DataTables
*An adaptable toolkit for creating and maintaining searchable and easily maintained interactive tables.*

This repository contains lightweight, DataTables-based dashboards that promote transparency around AI tools and vendors in libraries. The dashboards retrieve data from Google Sheets and display it in searchable, filterable tables with visual badges.

This framework can be adapted for other library initiatives, as demonstrated by a similar implementation in the SJSU Library DEI Accountability Dashboard.

Centralizing data in Google Sheets simplifies content management, allowing updates to be made in one place without manually editing LibGuides or library webpages.

The dynamic tables or "dashboards" use lightweight web technologies, including HTML, CSS, JavaScript, jQuery, Bootstrap, DataTables, and Papa Parse, without requiring a JavaScript application framework or complex build process.

## About the Making AI Visible Initiative

[Making AI Visible: Vendor Policies and Practices](https://library.sjsu.edu/aitools) is a San José State University Library initiative designed to increase transparency around the integration of AI in library electronic resources and empower users to make informed decisions about the tools available to them.

The initiative examines AI functionality, vendor policies, user choice, third-party AI providers, data handling, and model training practices. It makes this information publicly accessible through searchable and filterable tables.

The information presented is intended to support informed decision-making and does not constitute an endorsement of any vendor or AI tool by the SJSU Library or San José State University.

## Project Team

- Sharesly Rodriguez, San José State University Library
- Alison Throckmorton, San José State University Library
- Christine Holmes, San José State University Library

## Table of contents

- [About the Making AI Visible Initiative](#about-the-making-ai-visible-initiative)
- [Project Team](#project-team)
- [Interactive Tables](#interactive-tables)
- [Live Implementations and Potential Applications](#live-implementations-and-potential-applications)
- [Repository Structure](#repository-structure)
- [Prepare a Spreadsheet](#prepare-a-spreadsheet)
- [Adapt the Tables for Your Institution](#adapt-the-tables-for-your-institution)
- [Deploy](#deploy)
- [Optional: Preview Locally](#optional-preview-locally)
- [Spreadsheet Maintenance](#spreadsheet-maintenance)
- [Data and Privacy](#data-and-privacy)
- [Citation and Attribution](#citation-and-attribution)
- [Acknowledgments](#acknowledgments)

## Interactive Tables

| Table | Source Code | Live Implementation | Purpose |
| --- | --- | --- | --- |
| Vendor descriptions and AI types | [View source](vendor-tool-description-type-table/) | [View table](https://library.sjsu.edu/explore-ai-tools) | Displays vendors, AI tools, access links, tool descriptions, and AI types. |
| Functionality and governance | [View source](vendor-tool-functionality-policy-thirdpartydisclosure-datatraining-retention/) | [View table](https://library.sjsu.edu/aitools) | Displays AI functionality, vendor policies, third-party providers, user choice, model training, and data retention practices. |

Both dashboards share the formatting helpers in [`demo-utils.js`](demo-utils.js).

## Live Implementations and Potential Applications

- [Making AI Visible: Vendor Policies and Practices](https://library.sjsu.edu/aitools) : Documents and filters AI functionality and vendor practices in SJSU Library databases and electronic resources.
- [SJSU Library DEI Accountability Dashboard](https://library.sjsu.edu/diversity/dashboard) : Demonstrates another application of the spreadsheet-driven approach for institutional reporting and accountability in diversity, equity, and inclusion initiatives.

The Google Sheets-driven approach can be adapted for other library initiatives that require transparent, periodically reviewed records. Institutions may replace the data fields and badge categories with subjects such as accessibility practices, open access options, collection priorities, or other policy criteria.

## Repository structure

```text
making-ai-visible/
├── demo-utils.js
├── vendor-tool-description-type-table/
│   ├── index.html
│   ├── demo.js
│   └── demo.css
└── vendor-tool-functionality-policy-thirdpartydisclosure-datatraining-retention/
    ├── index.html
    ├── demo.js
    └── demo.css
```

## Prepare a spreadsheet

### 1. Create or copy a sheet

Create one sheet with a tab containing the vendor records. Use this repository's existing columns or deliberately adapt the JavaScript field names described below.

Keep the first row as the header row. Papa Parse uses these headers as keys, and all column matching is case-sensitive.

For the **vendor descriptions and AI types** dashboard, use these headers:

| Header | Example |
| --- | --- |
| `Display Name` | Example University Libraries |
| `Product Name (with Access Link)` | Two lines: tool name, then `https://example.edu/tool` |
| `Tool Description` | A plain-text description |
| `AI Type(s)` | `Generative, Summarization` |

For the **functionality and governance** dashboard, use these headers:

| Header | Example |
| --- | --- |
| `Database Vendor / Publisher` | Example Vendor |
| `AI Tool Name (with Access Link)` | Two lines: tool name, then `https://example.edu/tool` |
| `AI Functionality` | `Generative, Recommender` |
| `AI Policy & Documentation Links` | Two lines: link label, then `https://vendor.example/policy` |
| `Third Party AI Usage Disclosure` | `Yes`, `No`, `Unclear`, `Not Used`, `No Data Found`, or `Not Applicable` |
| `Third Party AI Provider(s)` | Provider names |
| `Can I use this resource without using AI? (Beta)` | `Yes`, `No`, `Partial`, `Unclear`, or `No Data Found` |
| `Does the model train on my data?` | `Yes`, `No`, `Partial`, `Unclear`, or `No Data Found` |
| `Is my data retained?` | `Yes`, `No`, `Partial`, `Unclear`, or `No Data Found` |

### 2. Publish or share the sheet

The dashboards use a public CSV export URL, so the spreadsheet must be:

- Published on the web, or
- Shared with viewer access to everyone who needs to open the dashboard

To find the spreadsheet ID, open the sheet and copy the value between `/d/` and `/edit`:

```text
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
```

Use an exact sheet tab name in the CSV URL. Spaces and other characters in a sheet name must be URL-encoded.

The CSV format is:

```text
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/gviz/tq?tqx=out:csv&sheet=SHEET_NAME
```

For example:

```text
https://docs.google.com/spreadsheets/d/abc123/gviz/tq?tqx=out:csv&sheet=Vendors
```

Test the URL in a browser before changing the project. It should download or display CSV rather than an HTML sign-in page.

## Replicate the dashboard for an institution

### 1. Copy the repository

Fork or clone this repository into the institution's GitHub organization:

```bash
git clone https://github.com/YOUR-ORGANIZATION/making-ai-visible.git
cd making-ai-visible
```

Keep at least one copy of the two dashboard folders. You can also rename a dashboard folder to match the institution's site structure.

### 2. Replace the spreadsheet URL

In the selected dashboard's [`demo.js`](vendor-tool-description-type-table/demo.js) or [`demo.js`](vendor-tool-functionality-policy-thirdpartydisclosure-datatraining-retention/demo.js), replace the `var url = ...` value:

```javascript
var url =
  'https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/gviz/tq?tqx=out:csv&sheet=Vendors';
```



### 3. Match the spreadsheet headers

The row mapping in `demo.js` connects spreadsheet headers to table fields. If the institution changes a header, update both values in the mapping.

For example:

```javascript
displayName: TableDemoUtils.escapeHtml(row['Display Name'] || ''),
```

Changing the column title in Google Sheets requires changing `'Display Name'` to the new exact header. The DataTable property (`displayName`) can remain unchanged unless the table column is also changed.

To add a field:

1. Add a spreadsheet header.
2. Add the value to the `rows` mapping in `demo.js`.
3. Add a matching DataTable column object in `createTableColumns()`.
4. Optionally add a badge or link formatter.

### 4. Add or remove status badge values

Badge styles are defined in the row mapping as label-to-Bootstrap-class objects. For example:

```javascript
aiTypes: TableDemoUtils.formatBadges(row['AI Type(s)'], {
  'Generative': 'bg-secondary',
  'Summarization': 'bg-info text-dark',
  'Recommender': 'bg-success'
}),
```

Add new labels to the object for institution-specific values. Labels not listed there use `bg-secondary` by default.

Use [`demo-utils.js`](demo-utils.js) for plain text, links, or badge formatting instead of duplicating HTML-generation code.

### 5. Update labels and filters

To change column titles, edit `createTableColumns()` in `demo.js`.

To change filter buttons in the governance dashboard:

- Update the button text and `data-filter-value` values in its [`index.html`](vendor-tool-functionality-policy-thirdpartydisclosure-datatraining-retention/index.html).
- Update `activeFilters` and `matchesGovernanceFilter()` if a new filter group or rule is needed.
- Keep filter values consistent with the exact spreadsheet text.

### 6. Customize the page and styles

Edit the institution name and introductory content in `index.html`. Edit `demo.css` in the selected dashboard folder to adjust layout, table behavior, and badge appearance.

Do not change the shared utility script unless the change should apply to every dashboard.

## Deploy

The easiest way to publish these dashboards is with GitHub Pages. GitHub hosts the files and provides a public website URL; no web server or command-line setup is required.

1. Create or copy this repository in the institution's GitHub account.
2. Make sure the spreadsheet URL and spreadsheet headers have been updated.
3. Open the repository on GitHub.
4. Open **Settings**.
5. Select **Pages** in the left sidebar.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select the branch that contains the finished dashboards and select **/** (root) as the folder.
8. Select **Save**.
9. Wait for GitHub to finish deployment, then open the Pages link shown on the Pages settings screen.

For example, a dashboard will usually have a URL similar to:

```text
https://YOUR-ORGANIZATION.github.io/making-ai-visible/vendor-tool-description-type-table/
```

Routine updates to Google Sheets content do not require changes to GitHub or a dashboard redeployment. After the spreadsheet and dashboard URL are configured, published spreadsheet changes are available to the live dashboard when users refresh or reopen the page.

Changes to underlying code, column mappings, labels, filters, or page styling do require a change in GitHub and deployment to the selected branch or hosting service. Keep spreadsheet content updates separate from code or configuration changes.

Keep `demo-utils.js` at the repository root because the two `index.html` files load it with `../demo-utils.js`.

## Optional: Preview locally

The dashboards can also be viewed on a local computer before they are published. This is optional and requires opening a terminal and running one command.

```bash
python3 -m http.server 4173
```

Run this command from the repository root, then open:

- <http://localhost:4173/vendor-tool-description-type-table/>
- <http://localhost:4173/vendor-tool-functionality-policy-thirdpartydisclosure-datatraining-retention/>

Stop the local preview by closing the terminal or pressing `Ctrl+C`. This preview is not needed after the dashboards are published through GitHub Pages.

## Spreadsheet maintenance

- Keep headers exact and unchanged unless `demo.js` is updated.
- Keep one record per spreadsheet row.
- Separate repeated badge categories with commas.
- Put linked names and URLs on adjacent lines for the link formatters.
- Check for blank CSV lines and extra header whitespace.
- Test every change in an incognito/private browser window to confirm no cached or signed-in Google response differs from public visitors.

Routine content updates can be made directly in the spreadsheet. Header renaming or changes to the dashboard's expected fields require corresponding updates in `demo.js`.

## Data and privacy

Only use values and links appropriate for public publication. Verify the spreadsheet sharing settings and avoid placing restricted, personal, or licensed information in a publicly accessible sheet. Review institutional privacy, accessibility, and copyright requirements before publishing a local or external copy.


## Citation and Attribution

We welcome the reuse and adaptation of these dashboards by other libraries and institutions. If you find this resource helpful, feel free to give a shout-out to the [Making AI Visible initiative](https://library.sjsu.edu/aitools) at San José State University Library.

## Acknowledgments

Special thanks to Christina Mune and Mike Meth for their leadership, guidance, and support of the Making AI Visible initiative. Thanks  to Nick Szydlowski and Lyna Nguyen for their technical consultation on the original DataTables and Springshare implementation. We also acknowledge the SJSU Library Primo Research Assistant Team, whose [evaluation of Primo Research Assistant](https://scholarworks.sjsu.edu/faculty_rsca/6768/) helped inform the development of the Making AI Visible initiative.
