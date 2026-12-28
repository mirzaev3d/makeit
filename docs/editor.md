# The editor

[User guide](README.md) · Previous: [Getting started](getting-started.md) · Next: [Elements](elements.md)

![The editor with a headline selected](images/editor.jpg)

## The window

| Part | What it is for |
|---|---|
| Menu bar | All commands, the document title, **Edit / Preview**, **Save**, **Present** and **Export** |
| Toolbar | Undo, redo, position and text settings of the selection, page theme, snapping, guides, grid, rulers and zoom |
| Tool strip, far left | Drawing and selection tools |
| Left panel | **Pages**, **Layers**, **Insert**, **Images**, **AI** |
| Canvas | The page you are editing |
| Page strip, below the canvas | Thumbnails of all pages |
| Right panel | **Design**, **Motion**, **Document**, **Links** |
| Status bar | Page number, page size, pointer position and the current selection |

**Links** is hidden until you open it with **Window → Links panel**.

Drag a panel tab to move it between the left and right panels. The three-dot button on a panel shows and hides tabs. **Window → Panels and tabs → Reset panel layout** puts everything back. Press `Tab` to hide all panels and `Tab` again to bring them back.

## Tools

| Tool | Key | Use |
|---|---|---|
| Select | `V` | Pick, move, resize and rotate elements |
| Direct select | `A` | Pick an element inside a group, or edit the points of a path |
| Pen | `P` | Click for a corner, drag for a curve |
| Add, delete, convert point | `=`, `-`, `Shift+C` | Change the points of a path |
| Pencil | `N` | Draw freehand |
| Text | `T` | Draw a text frame |
| Image frame | `F` | Draw an empty frame for a picture |
| Rectangle, ellipse | `M`, `L` | Draw shapes |
| Polygon | `Y` | Draw a polygon |
| Line | `\` | Draw a line |
| Rotate | `R` | Turn the selection |
| Gradient | `G` | Set a gradient |
| Eyedropper | `I` | Copy the style of one element to others |
| Hand | `H` | Move around the page. Holding `Space` does the same |
| Zoom | `Z` | Zoom in on a place |

To finish a pen path, click its first point to close it, or press `Enter` or `Esc` to leave it open. Double-click a path to edit its points, and hold `Alt` to move one side of a curve handle on its own.

## Select and arrange

- Click an element to select it. Hold `Shift` or drag a box to select several.
- Drag to move, drag a handle to resize, and drag the round handle to rotate.
- Hold `Shift` while dragging to keep proportions or direction. Hold `Alt` while dragging to make a copy.
- Arrow keys move the selection by 1 pixel, or by 10 with `Shift`.
- For exact values, type into **X**, **Y**, **W**, **H** and **°** in the toolbar or the **Design** tab.
- Right-click for a menu with order, alignment, flip, lock, hide, animation and link commands. The same commands are in the **Object** menu.

A small bar floats above the selected element with its most common commands, such as duplicate, order, animate, lock and delete.

### Copy a style

**Copy style** (`Ctrl+Alt+C`) and **Paste style** (`Ctrl+Alt+V`) carry the look of one element to another without changing its content.

### Replace an object

![The Replace window](images/replace.jpg)

Select a picture, icon, shape or other object and press `Shift+R`. You can swap it for a picture, gradient, icon, colour, a file, a link or whatever you last copied. Its position, size, animation and links stay the same. For a picture used more than once, you can replace it everywhere at the same time.

## Groups

- `Ctrl+G` groups the selection, `Ctrl+Shift+G` ungroups it.
- Groups can contain other groups.
- Double-click a group to work inside it, and press `Esc` to leave.
- Right-click for **Take out of the group**, **Ungroup everything inside** and **Rename the group**.

## Layers

The **Layers** tab lists every element on the page, with the top one first. Click to select, drag to change the order, and use the icons to hide or lock an element. Groups appear as folders you can open.

## Pages

- Add a page with the plus button in **Pages**, or with **Page → Add page**.
- **Page → Page from layout** adds a ready-made page, such as a cover, timeline, pricing table, quote or team page.
- Drag thumbnails to change the order. Right-click one for more commands.
- `Page Up` and `Page Down` move between pages.
- `Shift+O` shows all pages at once.
- **View → Page strip** puts the strip below the canvas, to its right, or hides it.

With nothing selected, the **Design** tab shows the page itself: its background, a second colour for a gradient, and whether the master page applies.

### Master page

Whatever you place on the **Master** page, at the top of the **Pages** tab, appears on every page. Use it for a logo, a footer or page numbers. **Insert → Page number** adds a number that updates itself. To send an existing element there, right-click it and choose **Move to master**. To leave the master off one page, set **Apply master** to **No**.

## Page size and units

![The page size window](images/page-size.jpg)

Choose **File → Page size and units…** to change the size after you have started. Leave **Scale the content to the new size** ticked to resize the elements along with the page.

**View → Units** switches rulers and number fields between pixels, millimetres, centimetres, metres, inches and points.

## Rulers, guides and grid

- Drag from a ruler to add a guide. Right-click the page to add one at that point.
- **View → Clear guides** removes all guides.
- Set margins, columns and the gap between columns in **Document → Document setup → Margins and columns**, then show them with `Ctrl+'`.
- **View → Snapping** makes elements stick to guides, edges and each other.

## Themes, colours and fonts

![The theme gallery](images/themes.jpg)

A theme sets the colours and fonts of the whole document. Choose one from **Page design** in the toolbar, or open **Page → Themes…** to see all 58 with previews.

- Colours picked from the theme palette change when you change the theme. Colours you set by hand stay as they are.
- In the **Document** tab you can edit each theme colour and choose the heading and body fonts.
- **Page → Page colours** switches between the light and dark version of the theme.

### Paragraph styles

The **Document** tab has styles such as **Heading 1**, **Body** and **Caption**. Click one to apply it to the selected text. When you change a style, all text that uses it changes too. **Save as style** in the **Design** tab makes a new style from the selected text.

![The Document tab with themes and styles](images/document.jpg)

### Fonts

Six families are built in and work offline: Inter, Playfair Display, Unbounded, Montserrat, Lora and Manrope. **More fonts…** opens the Google Fonts catalogue, with a search and filters for style and for Cyrillic. Google fonts need the internet, and so do the themes that use them.

## Undo

`Ctrl+Z` undoes and `Ctrl+Y` redoes, up to 200 steps. The history starts again when you open a document.
