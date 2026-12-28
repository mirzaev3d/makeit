# Exporting

[User guide](README.md) · Previous: [AI assistant](ai-assistant.md) · Next: [Keyboard shortcuts](shortcuts.md)

Press `Ctrl+E` or click **Export**. Choose a format, then its settings, then **Export**.

![The Export window](images/export.jpg)

## Which format to choose

| You want to | Format |
|---|---|
| Keep editing later, or on another computer | **Project HTML** |
| Send a presentation with motion, links and video | **Interactive HTML** |
| Print, or send a fixed document | **PDF** |
| Let someone edit it in PowerPoint or Google Slides | **PowerPoint** |
| Post pages as pictures | **PNG** or **JPG** |
| Keep a small backup, or feed another program | **JSON** |

For PDF, PowerPoint, PNG, JPG and interactive HTML you can export all pages, the current one, or a range.

## Project HTML

The same file `Ctrl+S` saves: your document together with the editor. It is about 11 MB plus your pictures and media.

## Interactive HTML

One file that plays in any modern browser, with animation, galleries, links and navigation. It needs no internet, except for maps, web video, linked pictures and Google fonts that could not be stored in the file. Choose one of 14 navigation designs.

The file contains the document's data, so a recipient can open it in MakeIt and edit a copy.

## PDF

PDF pages keep the size of your document: an A4 page gives an A4 PDF. Choose standard, high or maximum quality.

- **Flattened** makes each page one picture.
- **Each element a layer** lets you switch elements on and off in a PDF reader that supports layers, such as Adobe Acrobat.

In both, pages are pictures, so text can't be selected or searched. Animations are not included, and video shows its cover picture.

## PowerPoint

Text, counters, plain shapes, solid and outline buttons, tables, charts and video stay editable. Everything else, such as pictures with effects, vector paths, maps, 3D models and text with a gradient, is placed as a picture.

Things to check after exporting:

- **Charts.** Every kind stays a real chart whose data you can edit in PowerPoint. Small details can differ: rows are listed from bottom to top, lines and areas don't mark the highlighted point, and an area has straight edges.
- **Fonts.** PowerPoint uses the fonts on the viewer's computer. If a font is missing, it picks another and lines may break differently.
- **Motion.** With **Animations** on, entrance effects, loops and transitions become the nearest PowerPoint effect. They will not look exactly the same.

## PNG and JPG

Choose a resolution from 0.5× to 3×. Several pages come as one ZIP or as separate files. PNG is better for text and flat colour, JPG gives smaller files for photos.

## JSON

The document data without the editor. MakeIt opens it with **File → Open…**.

## Export to Google Drive

**Destination → Google Drive** needs one of the Drive connections described in [Images and PDF](images-and-pdf.md#google-drive). Without one, the file downloads and Drive opens in a new tab, so you can drop it in.
