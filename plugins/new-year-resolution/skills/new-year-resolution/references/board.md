# Vision board and scorecard page

One HTML page made from `assets/board-template.html`. It shows what the resolution and check-in log say. Never type a result into the page that isn't in the log.

## What it looks like

- **Vision board:** one piece per goal, each with one huge number. It arranges itself for any number of goals, and looks best with 5 to 8.
- **Scorecard:** a coloured total per goal, then a month-by-month table: teal met that month's share, coral didn't.

Both views come in two starter themes:

- **Tiles** (the default): a bento grid of rounded tiles on aqua, like a year-in-review story.
- **Collage:** a bright, messy, handmade board. Painted pictures on torn paper, handwritten notes, washi tape, and the year cut from coloured paper.

On a computer each view fits one screen. If they'd like to look first, show them `assets/board-preview.html`, which has made-up data and buttons to switch between the two themes. Add `#collage` to its address to open with the collage. Open it in their browser if you can, or make a private page from it. Never put their data in the preview file.

## If they want a design change

To switch themes, change `theme` in the data block of their board. The first time they switch to the collage, also add its pictures as in step 2 of Create. The numbers stay the same. If they want something else, change their own copy, not the template. Keep the data block and the way numbers are worked out, system fonts plus the fonts and pictures built into the file, and no links to outside files, so the page still works offline.

## Create

Ask which starter theme they'd like, Tiles or Collage, in the same question as the views when you can. If they don't mind, use Tiles.

1. Copy the template file to `{YEAR}-board.html`, next to the resolution. Copy it as a file; you don't need to read or retype the styles and script. Ask before replacing an existing file.
2. For the collage only, add its pictures to the end of the copy: `cat assets/collage-pictures.html >> {YEAR}-board.html`. Add them once, and don't read that file: it is about 550 KB of pictures. If you can't run a command, use Tiles and say why.
3. Fill in only the `<script type="application/json" id="data">` block. Find the block with a search and read only those lines: the last lines of the file are a built-in font, long and not useful to read, and in a collage the pictures too. Leave the rest of the file as it is, unless they asked for a design change. Write every `<` inside the block as `\u003c`.
4. If you can create a private page (an artifact) from the file, do that and keep its link. If you can't, the file itself is the board: tell them to open it in a browser.
5. Write the file path and link under "My board" in the resolution. Ask before changing an existing resolution.

## The data block

| Field | What goes in it |
| --- | --- |
| `year`, `title` | The year, and a short heading in their language |
| `line` | "My year in one line" |
| `show` | `{"vision": true, "scorecard": true}`, set to what they chose |
| `theme` | `"collage"` for the collage. Leave it out for tiles |
| `throughMonth` | Last month covered by a monthly check-in, 0 at the start |
| `updated` | Date of the last check-in as `YYYY-MM-DD`, empty at the start |
| `locale` | Their language, such as `th` or `en` |
| `labels` | Leave `{}` for English. Otherwise translate these keys: `vision`, `scorecard`, `onTrack`, `behind`, `over`, `notStarted`, `missing`, `done`, `soFar`, `shouldBe`, `limit`, `updated`, `empty`, `log`, `met`, `missed`, `blank`, and `room` for the collage ("Room for surprises", on an empty frame shown with 7 goals) |
| `goals` | One entry per goal, below |

Each goal has `name` (short, such as "Exercise"), `type` (`project`, `time`, `money` or `count`), `why` (their words, or leave it out) and `target` (short text, such as "96-144 sessions").

- **Headline (optional):** `big`, the number they'd put on a poster, up to about 8 characters, and `note`, a few words after it. For example `"big": "8-12", "note": "classes a month"`, or `"big": "24-30K", "note": "saved this year"`. It must say the same as their plan. Without it, the page uses `min` and `max`, or the goal's name.
- **Time, money and count** (a number of things, such as books or clients)**:** `unit` (optional), `min` and `max` for the whole year, and `months`, such as `{"1": 9, "2": 10}`. Leave a month out if they didn't say. A blank is not zero.
- **A limit** (spend or do at most this much): add `"direction": "atMost"` and give `max`.
- **Project:** `milestones`, a list of `{"label", "due": "YYYY-MM-DD", "done": false}`.
- **Picture for the collage:** `art`, the painted picture that suits the goal. Use a different one for each goal when you can: `money` (jar of coins), `move` (running shoes), `cook` (pan of vegetables), `table` (sharing a meal: family, friends), `make` (paintbrushes: creative work), `read` (books), `work` (envelope with a heart: clients, income, giving), `learn` (notebook and light bulb), `travel` (suitcase), `home` (little house), `rest` (tea and a sleeping cat: sleep, calm), `grow` (seedling: anything else).
- **Photo (optional):** `image`, a `data:image/...` address. Use only a photo they give you. Shrink it to about 800 pixels wide and use a script to put it in the file. In the collage it takes the place of the painted picture.

If a goal has no numbers on purpose, for example for health reasons, leave it off the page.

## Update after a check-in

1. Open `{YEAR}-board.html`. Change only the data block: add the month's numbers, mark finished milestones, set `throughMonth` and `updated`.
2. Update the same page at the link in the resolution, so the link stays the same. Don't create a second page.
3. A weekly check-in changes the page only if a milestone or a number changed.
