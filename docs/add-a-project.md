# Add, change or remove a project

## Add

1. Copy `content/projects/_TEMPLATE.js` and give the copy a short name, such as `smart-cane.js`. Use small letters and dashes.
2. Fill it in. Only `name`, `field` and `summary` are required. Delete the lines you do not need.
3. Save and push.

The project appears in the matrix, in the Work section, beside the skills in its `stack`, and on the CV if you set `onCv: true`.
If a row gets a fifth project, the matrix grows a fifth column by itself.

## Add a picture

1. Save it in `assets/images`, about 1200 pixels wide, as `.webp`, `.png` or `.jpg`.
2. Add the `image` lines from the template. Describe the picture in `alt` for people who cannot see it.
3. Pictures are shown for projects with `featured: true`.

## Move

Change `order` to move it along its row. Change `field` to move it to another row.

## Remove

Delete its file. If the build then says that something still points to it, remove that `project:` line too.
