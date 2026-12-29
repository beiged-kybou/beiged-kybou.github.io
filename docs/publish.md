# See your changes and publish them

## On github.com, without installing anything

1. Open the file, for example `content/education.js`, and press the pencil.
2. Change the text and press **Commit changes**.
3. After about a minute the website is updated. The **Actions** tab shows the progress.

If the Actions tab shows a red cross, open it: the message says which file to fix. The live website stays as it was until then.

## On your computer

You need [Node.js](https://nodejs.org) 22 or newer. Nothing else has to be installed.

| Command | What it does |
| --- | --- |
| `npm run dev` | Shows the site at http://localhost:4000 and builds again when you save |
| `npm test` | Builds the site and runs every check |

Then publish:

```
git add -A
git commit -m "Update my CGPA"
git push
```

## The GitHub calendar

GitHub builds the site again every night, so the calendar stays fresh. GitHub pauses this when nothing in the repository
has changed for 60 days. To start it again, open **Actions**, choose the workflow and press **Enable**.
