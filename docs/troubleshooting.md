# Troubleshooting and limits

[User guide](README.md) · Previous: [Online services and privacy](online-services.md)

## Saving and opening

**My document is gone after reopening MakeIt.** Click the **Continue where you left off** card in the start window to load the draft. If the card is missing or shows another document, the draft was replaced when MakeIt was opened again, the browser's data was cleared, or you are in another browser or a private window. Open your last saved project file instead.

**Every save makes a new file.** Your browser can't write to an existing file. Use Chrome or Edge.

**The project file is very large.** Videos, music, 3D models and big photos are stored inside it. Use links for long videos, lower the maximum size under the gear button in **Images** before adding photos, and delete files listed under **Unused**.

## Pictures, maps and fonts

**A picture disappears without the internet.** It was placed as a link, because its site did not allow copying. Download it and add the file.

**A map is blank.** Check the connection. Some company networks block map services.

**Remove background leaves bits behind.** Raise **Background tolerance**. On photos with a busy background, use a dedicated tool and bring back the PNG.

**Text looks different on another computer.** The document uses a Google font and that computer is offline. Use one of the six built-in families if you will present without a connection.

## PDF links

**The frame does not update.** Open **Window → Links panel** and look at the status. [Images and PDF](images-and-pdf.md#linked-pdf-files) explains each one.

## AI

**"No connection to the service from this page".** The page you are on blocks the service, or you are offline. Open the downloaded `MakeIt.html`, or use **My browser**.

**"The answer has no deck data".** Copy the whole answer from the AI service, including the code block, and paste it again.

**A request with a key fails.** Check the key and its billing on the service's site. A chat subscription does not include API use.

## Export

**A PowerPoint file looks different.** See [what to check after exporting](exporting.md#powerpoint).

**Export is slow or fails.** Large pages at maximum quality need a lot of memory. Export a smaller range or a lower resolution.

## Known limits

- MakeIt is made for a computer with a mouse or trackpad.
- The automatic draft holds one document, and opening MakeIt twice without continuing replaces it.
- One person edits a file at a time. There is no live collaboration.
- Text in placed and exported PDF pages can't be edited, selected or searched.
- PowerPoint export has column and bar charts only.
- PDF links work on the computer where you made them.
- When MakeIt is embedded in another website, that site may block maps, stock photos, web video and AI services.

These online features have not been fully tested in this release: AI services with an API key, stock photo search, Google Drive sign-in and live map tiles. Please report problems.

## Report a problem

Open an [issue](https://github.com/mirzaev3d/makeit/issues) with your browser and its version, what you did, what happened and what you expected. Don't attach projects with private content or screenshots that show an API key.
