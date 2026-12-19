### Checklist PDF

Builds one print-ready A4 PDF per checklist file per language from `Checklists/`: 18 English and 18 Russian documents. The grammar is specified in [FORMAT.md](../../Documentation/FORMAT.md).

| File | Purpose |
| --- | --- |
| `build.mjs` | Renders each checklist into a styled HTML page and prints it to PDF with headless Chrome or Edge |
| `../Common/parse-checklist.mjs` | Shared parser, also used by the validator, so both tools read the same grammar |
| `Assets/MirraGames.png` | Company logo on the cover, skipped with a warning if missing |
| `Output/<Language>/` | Generated HTML and PDF, ignored by git |
| `../../CHANGELOG.md` | The first version row of its table supplies the version on the cover, skipped with a warning if missing |

### Usage

Requires Node.js 18 or newer and Chrome or Edge 131 or newer, which added the page margin boxes used for page numbers. The fonts load from Google Fonts, so the build needs internet.

```bash
node Tools/PrintPDF/build.mjs
```

With no arguments it builds every `.md` file under `Checklists/English/` and `Checklists/Russian/`, including `Platforms/`, into `Tools/PrintPDF/Output/English/` and `Tools/PrintPDF/Output/Russian/`, 4 browsers at a time. Pass files to build only those; the language is detected from the file's own headings and tags, or forced with `--language`:

```bash
node Tools/PrintPDF/build.mjs Checklists/Russian/Platforms/poki.md --output path/to/output
node Tools/PrintPDF/build.mjs path/to/checklist.md --language Russian --output path/to/output
```

| Exit code | Meaning |
| --- | --- |
| `0` | Every document was built |
| `1` | A document failed, no checklist was found, or no browser was found (HTML is still written) |
| `2` | Unknown option or language |

A grammar problem in a checklist prints a `Warning:` line with file, line, and rule, and the build continues. Run the [validator](../ValidateChecklists/README.md) first to get the full list.

### What a document shows

1. Cover: logo, title, lead, version, check and section counts, the `Checked on` date, a legend with the count per tag, and the section contents.
2. Sections: one row per item with a checkbox, the item ID, the tag as a colored chip (`Required` red, `Recommended` blue, `Practice` grey), the text, and reference numbers that link to `Sources`.
3. `Note:` and `Unity:` sub-lines under their item, in smaller type.
4. `Good to know`, `Not documented`, and `Sources` with the printed URL and the `login required` and `in Russian` marks.

### Languages

Text that the script adds itself, such as `How to read`, the legend, and the count words, comes from `STRINGS` in `build.mjs`. Words read from the checklist files, such as tags and section titles, come from `LANGUAGES` in `../Common/parse-checklist.mjs`. Both tables have `English` and `Russian`.
