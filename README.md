# Marcia Sable Davison memorial site

Plain HTML and CSS. Nothing to install or build. Double-click `index.html` to preview it.

## 1. Adding to the site later

- Photos: copy a `<figure>` block in `index.html`. Past about four photos, change `class="photos few"` to `class="photos"`.
- Memorial service videos: the section is written but hidden. Search `index.html` for `HIDDEN`.

## 2. Contact form

Messages go to the Formspree form `mwlbnjqy`. Once the site is live, send yourself a test message.

## 3. Publish on GitHub Pages

1. Create a new **public** repository and upload everything in this folder, with `index.html` at the top level.
2. Go to Settings > Pages. Under "Deploy from a branch", choose `main` and `/ (root)`, then save.
3. In the same place, enter `marciadavison.com` under "Custom domain".
4. At your domain registrar, remove any parking or redirect records, then add:

| Type  | Host | Value                    |
|-------|------|--------------------------|
| A     | @    | 185.199.108.153          |
| A     | @    | 185.199.109.153          |
| A     | @    | 185.199.110.153          |
| A     | @    | 185.199.111.153          |
| CNAME | www  | YOUR-USERNAME.github.io  |

5. When GitHub shows the domain check has passed (this can take up to a day), tick "Enforce HTTPS".

## Before you publish

Everything in a public repository can be seen by anyone, including old versions. Leave out living relatives'
full names, birth dates and addresses, and consider leaving out mothers' maiden names, which banks use as security questions.

## Font

Crimson Text, under the SIL Open Font License. The license is in `fonts/OFL.txt`.
