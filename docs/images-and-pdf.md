# Images and PDF

[User guide](README.md) · Previous: [Elements](elements.md) · Next: [Motion and presenting](motion-and-presenting.md)

## Add images

Drag files onto the page, paste them with `Ctrl+V`, or use **Images → Add files**. Drop a picture on an existing frame to put it in that frame. When you add several at once, MakeIt asks whether to lay them out as a grid, one per new page, a carousel or a stack.

![The Images tab](images/images.jpg)

The **Images** tab lists every file in the project. A green dot marks the ones in use.

- Click a picture to place it, or drag it onto a frame.
- Make folders and drag pictures into them.
- Filter by **Unsorted** or **Unused**, sort, and search by name.
- The gear button sets the maximum size and JPG quality for files you add. Lower values keep projects smaller.

**My library** keeps logos, pictures, video, music and 3D models for use in every project. It lives in this browser only, so it does not travel with a project file.

**Gradients** has 20 ready backgrounds. The plus button makes new ones.

## Fit, crop and adjust

Select a picture and use the **Design** tab.

| Setting | What it does |
|---|---|
| Fit frame | **Fill** covers the frame, **Fit inside** shows the whole picture, **Stretch** ignores proportions |
| Aspect | Sets the frame to 1:1, 16:9, 4:3, 3:4 or free |
| Crop / pan | Move the picture inside its frame and zoom with the mouse wheel. Press `Enter` when done |
| Image styles | One-click looks such as B&W, Warm, Vintage and Duotone |
| Mask shape | Circle, arch, hexagon, star and other outlines |
| Remove background | Clears a plain background. **Background tolerance** sets how much is removed. It works on even colours, not on busy photos |
| Filters | Brightness, contrast, saturation, grayscale, blur, hue, sepia, invert, vignette and tint |
| Set as background | Makes the picture fill the page behind everything else |

## Stock photos

Choose **Images → Source → Free stock sites**. There are two ways to use them:

- **Open a site in the browser.** Type a word and pick a site, such as Unsplash, Pexels or Pixabay. It opens in a window beside MakeIt. Drag a picture onto the page, or copy it and press **Paste**.
- **Search inside MakeIt.** Results appear in the panel. Some sources need a free API key, and the panel says which.

Check the license of each picture before you publish it.

## Google Drive

**Images → Source → Google Drive** offers three ways to connect:

1. **Your Drive in the browser** opens Drive in a window. Drag files across, or paste a share link of a picture that is open to anyone with the link.
2. **Drive folder on this computer** works with the Google Drive desktop app in Chrome or Edge. Choose the folder once, then open and save files in it.
3. **Google sign-in inside MakeIt** works only when MakeIt is hosted at an `https` address, and needs your own Google Client ID.

## PDF pages

You can bring in a PDF in three ways:

| To do this | Use |
|---|---|
| Put a PDF page in a frame and keep it linked to the file | Select a frame, then **File → Place → PDF…** |
| Turn PDF pages into new pages | **File → Place → PDF…** with nothing selected, or **New document from PDF** in the start window |
| Turn a PDF into editable slides | The [AI assistant](ai-assistant.md) |

In the first two, each PDF page is placed as a picture, so its text can't be edited.

With several frames selected, the next PDF pages go into the next frames. Choose how the page fits: show the whole page, fill the frame, or fit the frame to the page.

### Linked PDF files

A PDF in a frame remembers its file. When you save a new version of the PDF, MakeIt updates the frame. Open **Window → Links panel** to see and manage all links.

| Status | Meaning | What to do |
|---|---|---|
| Linked | The frame matches the file | Nothing |
| File changed | There is a newer version | Click **Update**, or **Update all** |
| Needs access | The browser is asking for permission again | Click **Allow access** |
| File not found | The file was moved, renamed or deleted | Click **Relink** and choose it |
| Page is not in the file | The new version has fewer pages | Pick another page |
| Saved copy | The browser gave no access to the original file | After editing the PDF, click **Choose new version** |

Live links need Chrome or Edge, with `MakeIt.html` opened from your computer. To stop automatic updates, clear **Update automatically when the file changes**. **Embed (remove link)** keeps the picture and forgets the file.

Links belong to one computer. If you open the project on another one, the pictures are there, but you need to relink the files to update them.
