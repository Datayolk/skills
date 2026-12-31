![New Year Resolution: set goals with a friend who gets it, in Claude Code](../../assets/new-year-resolution-cover.png)

# New Year Resolution

Set yearly goals with a friend who gets it. Tell Claude about the year you want, and get goals you can measure, a way to reach each one, and a simple page you can still use in December.

> No pressure to get this perfect. You can restart any time.

## How it works

1. **Switch to Claude Code** in Claude Desktop
2. **Paste one message** to install the skill
3. **Start a new session and type `/new-year-resolution`,** so Claude uses this skill and not another one
4. **Try Grill mode,** or tell the story of your year
5. **Get a plan** you can measure
6. **Pick a starter theme, [Tiles or Collage](#see-your-year-as-a-board),** and see your plan as a Vision board and Scorecard
7. **Schedule your check-in**
8. **Claude comes back** each time, asks how it's going, and updates your Scorecard

![Walkthrough: switch to Claude Code, install with one message, type /new-year-resolution, answer questions in Grill mode, get a plan, see the two starter themes, Tiles and Collage, and pick one, schedule a monthly check-in, then Claude asks about progress and fills in the scorecard](../../assets/new-year-resolution-demo.gif)

[Watch it as a video](../../assets/new-year-resolution-demo.mp4) (80 seconds, no sound). The chat screens are illustrations with steps shortened. The board is a real one, and Nina is a made-up person.

## See your year as a board

Once your plan is saved, Claude can turn it into two views on one page. They fit however many goals you have, whether you count money, times, books or finished steps.

- **Vision board:** one piece per goal, with one big number and why it matters to you.
- **Scorecard:** where each goal is now, and how each month went. Teal met that month's share, coral didn't.

Both views come in two starter themes. Pick one, and switch any time: your numbers stay the same.

### Starter theme 1: Tiles

Clean and bold. This is the default.

![Nina's vision board: seven tiles in aqua, teal, coral and blue with huge numbers, such as 24-30K saved this year and 8-12 classes a month](../../assets/new-year-resolution-vision-board.png)

![Nina's scorecard after March in the Tiles theme: a total for each goal, then a month-by-month table in teal and coral](../../assets/new-year-resolution-scorecard.png)

### Starter theme 2: Collage

Bright and handmade, with a painted picture for each goal, or your own photos.

![Nina's vision board in the Collage theme: painted pictures on torn paper with handwritten notes, such as a jar of coins for 24-30K saved and running shoes for 8-12 classes a month](../../assets/new-year-resolution-vision-board-collage.png)

![Nina's scorecard after March in the Collage theme: torn paper cards with a small painting for each goal, then a month-by-month table in teal and light coral](../../assets/new-year-resolution-scorecard-collage.png)

These are filled in for Nina, a made-up person. To try the page yourself, ask Claude `Show me an example board`, or download [`board-preview.html`](skills/new-year-resolution/assets/board-preview.html) and open it in a browser. Nothing extra to install.

The headline font is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) and the handwriting is [Mali](https://github.com/cadsondemak/Mali) (both SIL Open Font License). The collage pictures were made with an AI image model.

## Install in Claude Desktop

No terminal needed, but you do need to **switch to Claude Code**. This install message doesn't work in Chat or Cowork.

1. Open Claude Desktop and switch to Claude Code: select the code icon (`</>`) at the top of the sidebar. In some versions it's a tab called **Code**.
2. Under the message box, pick any folder and choose **Local**. A cloud session won't keep the skill.
3. Copy this, paste it into the message box, and send it:

   ```
   Install the new-year-resolution skill from https://github.com/Datayolk/skills into my ~/.claude/skills/new-year-resolution folder
   ```

4. Approve the steps when Claude asks.
5. Start a new session, choose the folder where you want to keep your goals, and type:

   ```
   /new-year-resolution Help me set my goals for 2027
   ```

Starting with `/new-year-resolution` tells Claude to use this skill, even if you have others for goals or planning. Claude replies in the language you write in, so Thai works too: `/new-year-resolution ช่วยตั้งเป้าหมายปี 2027 หน่อย`

The same message works in Claude Code in your terminal.

<details>
<summary><b>Use it in the Chat tab or on claude.ai instead</b></summary>

<br>

The message above installs the skill on your computer, for Claude Code. To use it in regular chats, add it from the Plugins page:

1. Select **Plugins** in the sidebar. If you see **Customize** instead, select it, then **Plugins**.
2. Select **Add**, then **Add marketplace**, and paste `Datayolk/skills`.
3. Find **new-year-resolution** and select **Add**.
4. Start a new chat.

On a work account, an admin may have turned off adding marketplaces.

</details>

<details>
<summary><b>Install as a Claude Code plugin</b></summary>

<br>

```bash
claude plugin marketplace add Datayolk/skills && claude plugin install new-year-resolution@datayolk
```

Installed this way, the command is `/new-year-resolution:new-year-resolution`. Type `/new-year` and pick it from the list.

</details>

<details>
<summary><b>Update, or fix a problem</b></summary>

<br>

To update, send:

```
Update my new-year-resolution skill in ~/.claude/skills/new-year-resolution from https://github.com/Datayolk/skills
```

| Problem | Try this |
| --- | --- |
| Claude answers without using the skill | Start a new session, then type `/new-year-resolution` |
| `/new-year-resolution` isn't in the list | Check that `SKILL.md` is directly inside `~/.claude/skills/new-year-resolution` |
| It works in Code but not in Chat | Chat needs its own install. See the steps above |

**Where the files are:** the skill is the folder [`skills/new-year-resolution`](skills/new-year-resolution). Copy all of it, including `assets` and `references`.

</details>

## What to say

In a new session, type `/new-year-resolution` first, then your message. For example: `/new-year-resolution Check in on my goals for this month`.

| You want to | Type |
| --- | --- |
| Set new goals | `Help me set my goals for 2027` |
| Check goals you already wrote | `Review my resolution. Is it clear enough?` |
| Check in | `Check in on my goals for this month` |
| Fill in numbers from your apps | `Connect my calendar to my goal check-ins` |
| See an example board | `Show me an example board` |
| Change the look | `Switch my board to the Collage theme` |
| Make a board | `Make a vision board and scorecard from my resolution` |

Attach or paste your resolution for everything except setting new goals and seeing the example board.

## Features

### 1. Two ways to start

- **Grill mode:** choose **Grill me**, and Claude asks short sets of questions with suggested answers until each goal is clear. It's curious, not harsh. Good when you don't know where to begin.
- **Let me tell you:** describe what you want to be proud of in December, or how you want to spend the year. Claude turns it into goals and asks only about what is missing.

You can switch at any time. Skip any optional question, and it won't be asked again.

### 2. Three kinds of goals, across your whole life

| Kind | What it is | Example |
| --- | --- | --- |
| **Project** | Has a finish line | Portfolio online by 30 June |
| **Time** | Something you want to keep doing | Exercise 8-12 times a month |
| **Money** | Saving, spending, earning or paying off | Save 24,000-30,000 this year |

Choose from eight areas: health, relationships, money, work or business, learning, hobbies, home and family, and giving.

### 3. Clear goals, friendly conversation

Claude uses SMART (specific, measurable, achievable, relevant, time-bound) as a checklist in the background. For time and money it suggests a minimum and a maximum, so a slow month doesn't end the plan.

### 4. Strategies you can judge

Each goal gets one main strategy. You track what you did and what changed, then decide:

| Did you do it? | Did the result move? | What to do |
| --- | --- | --- |
| Yes | Yes | Keep going |
| Yes | No | Keep the goal, change the strategy |
| No | No | Make it smaller or easier |
| No | Yes | Something else is working. Find out what |

### 5. A check that the plan fits your life

Claude looks at whether you have the time and money, whether the numbers add up, and whether goals compete with each other. It also helps you choose what *not* to do this year.

### 6. Check-ins you choose, using Claude Schedule

When your plan is ready, choose **Schedule monthly check-in**, weekly and monthly, your own rhythm, or no schedule. Claude shows you the day and time, and creates the scheduled task after you say yes.

Each time, Claude opens a new session, reads your plan, and asks how it went. You answer with rough numbers, and it updates your scoreboard and suggests one change. If you missed a month, you start again from today.

- **Weekly:** 5 minutes, three questions
- **Monthly:** 20 minutes, fill in the scoreboard and choose one change
- **Quarterly:** 30 minutes, see which strategies work and which goals to change

You can see, pause or delete check-ins on the **Scheduled** page in Claude Desktop (look under **More** in the sidebar if you don't see it). A check-in saved on your computer runs only while Claude Desktop is open and the computer is awake. If scheduling isn't available where you use Claude, it writes a reminder for your own calendar.

### 7. A vision board and scorecard, if you want them

After your plan is saved, Claude asks whether you want a **Vision board** (your goals and reasons in a Tiles or Collage theme, with your own photos if you like), a **Scorecard** (each month against where you should be), both or neither. It makes a private page and saves a copy as an HTML file next to your plan. Each check-in updates it. If private pages aren't available on your account, you still get the file.

[See what they look like](#see-your-year-as-a-board).

### 8. Numbers filled in from your apps, if you want

Claude can read some numbers for you at each check-in, using **connectors** in Claude. For example, it can count exercise from your calendar or fitness app, or read savings from your own spreadsheet. You choose which goals.

1. Connect the app in Claude's connectors settings, and sign in there. Never paste a password into the chat.
2. Agree with Claude on what counts, such as "events with *gym* in the title".
3. Claude tries it on recent data and shows you what it found.

At each check-in you see the numbers and can correct them before they are saved. Claude is told only to read from your apps, not to change anything. If an app isn't connected or finds nothing, Claude asks you instead of writing zero. Which apps you can connect depends on your Claude account.

## What you get

- **Your resolution:** goals, strategies, and your story to reread at the end of the year
- **A one-page scoreboard:** every goal in one table
- **A vision board and scorecard page (optional):** choose either, both or neither. It is private, and your check-ins keep it up to date
- **Review forms:** weekly, monthly and quarterly

See a [full example](skills/new-year-resolution/references/example.md) from Nina, a made-up person.

## Good to know

- No other apps are needed. Connecting one is optional.
- Claude replies in the language you write in.
- A resolution is personal. Check what is in it before you share it.
- It doesn't recommend specific investments, and it doesn't replace a doctor or other professional.
