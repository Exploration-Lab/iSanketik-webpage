# Publishing and updating the page

## Publish for the first time

You need write access to `Exploration-Lab/iSanketik-webpage`.

1. Clone the repository.
   ```bash
   git clone https://github.com/Exploration-Lab/iSanketik-webpage.git
   cd iSanketik-webpage
   ```
2. Copy everything from the unzipped `iSanketik-webpage` folder into the clone, including the hidden file `.nojekyll`. Replace the old `README.md`.
   ```bash
   cp -R /path/to/unzipped/iSanketik-webpage/. .
   ```
   The `/.` at the end matters: it copies hidden files too.
3. Check, commit and push.
   ```bash
   git status
   git add -A
   git commit -m "Add iSanketik project page"
   git push origin main
   ```
   If git asks for a password, use a GitHub personal access token or run `gh auth login` first. GitHub does not accept account passwords for pushes.
4. Turn on GitHub Pages. On GitHub, open **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **main** and **/ (root)**, then **Save**. This needs admin or maintainer access.
5. Wait a minute or two. The address appears at the top of the same settings page. For this repository it should be `https://exploration-lab.github.io/iSanketik-webpage/`.
6. Add that address to the **About** box of this repository and the code repository, and to the Hugging Face dataset card.

## Make a change later

```bash
git pull
# edit the files, then open index.html in a browser to check
git add -A
git commit -m "Describe the change"
git push
```

The live page updates within a few minutes. If you still see the old version, reload with Ctrl+Shift+R (Cmd+Shift+R on a Mac).

To undo the last published change: `git revert HEAD`, then `git push`.

## Where to edit

| To change | Edit |
|---|---|
| Text, authors, buttons, talk, contact | `index.html` |
| A link | `index.html`. Search for the old address and replace every match. The paper link appears twice. |
| A result, split size or chart value | `assets/js/data.js`. Each block names the paper table it comes from. |
| A number inside a sentence or the English and Hindi lists | `index.html`. Search for the number, since some values appear in both files. |
| Citation | The `cite` section **and** the `citation_...` tags at the top of `index.html` |
| Colors and fonts | The `:root` block at the top of `assets/css/style.css` |
| A paper figure | Replace `fig1-multimodality.png`, `fig2-taxonomy.png` or `fig3-pipeline.png` in `assets/img/`, then update its `width` and `height` in `index.html` |
| The score beside a name under "Task details" | That task's `<summary>` in `index.html` |
| What is publicly available | The table under `id="availability"` in `index.html`, and its "Checked on" date |
| "Last updated" | The footer of `index.html` |

## Common updates

**Model weights are released.** Change the "Trained model weights" row from `class="no"` to `class="yes"`, write "Available" and link to the model.

**Language identification data is released.** Update its availability row and the "Not on Hugging Face" cell in the "Data and code for each task" table.

**A preprint appears.** Update its availability row and add a button beside "Paper" at the top of the page.

**A new text language is added.** Copy the whole `<article class="lang" id="lang-hindi">` block, change its `id`, text, numbers and links, then add the splits to `tasks`, and any scores to `results`, in `data.js`. Update the sentence that opens the Languages section.

**A new baseline is added.** Add a row to `results` in `data.js` and describe it in that task's section.

## Every few months

- Click each button and link.
- Compare the numbers and license with the current Hugging Face card and code README.
- Refresh the availability table and its date.
