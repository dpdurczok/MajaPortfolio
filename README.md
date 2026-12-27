# Maja Praszelik · Architecture portfolio

Open `index.html` directly or publish the repository root on GitHub Pages. No build is required. Polish is the default. Append `?lang=en` to share an English link.

## Editing the gallery

Edit `gallery.js` and refresh the browser. Keep the object after `const gallery =` valid JSON with double quotes and no trailing commas.

- Each entry in `projects` creates a separate section, in the order listed. `title`, `label` and `description` each hold Polish and English text. You can link directly to a project by appending its ID, such as `#house`.
- Within each project, `rows` groups the main views. The optional `drawings` list adds technical thumbnails. The viewer cycles through only that project's rows and drawings. Use each image ID once. On phones the first view is initially selected unless the project specifies a different image ID in `mobileCover`.
- `images` maps each image ID to `[PDF page, crop, Polish caption, English caption]`. Pages start at 1. A crop is `[left, top, right, bottom]` in percentages measured from the top left. Use `null` for a whole sheet.

## Images from outside the portfolio PDF

The internship projects use `[null, null, Polish caption, English caption]` to mark independent assets. The exporter keeps these when you refresh the portfolio. Each ID has three files in `images/` with the suffixes `-full.webp`, `-small.webp` and `-thumb.webp`. Their maximum widths are 2480, 800 and 176 pixels.

Always remove the entire title block from new architectural sheets before making any WebP versions. Inspect the exported pixels and remove embedded metadata. Keep source archives, original sheets and any unredacted files outside the repository.

## Refreshing from a corrected PDF

Keep the PDF outside the repository. Check that the page numbers still point to the intended artwork and exclude the CV. Adjust crops if the layout changed. Run the following in the site folder using Python 3.9+, Pillow 9.1+ with WebP support, and Poppler's `pdftoppm` on PATH.

```sh
python3 tools/export.py "/path/to/corrected.pdf"
```

The exporter regenerates thumbnails, previews and full views for PDF entries in `images/` and records their proportions in `ratios.js`. Run it when adding or replacing images. Reordering work or editing text requires no export. Check the images and review any unused files flagged by the exporter before publishing.

The email and year range are in `index.html`. Interface translations are in `site.js`.
