![Yearly Resolution: set goals with a friend who gets it, in Claude Code](../../assets/yearly-resolution-cover.png)

# Yearly Resolution

Set yearly goals with a friend who gets it. Tell Claude about the year you want, and get goals you can measure, a way to reach each one, and a simple page you can still use in December.

> No pressure to get this perfect. You can restart any time.

## How it works

1. **Switch to Claude Code** in Claude Desktop
2. **Paste one message** to install the skill
3. **Try Grill mode,** or tell the story of your year
4. **Get a plan** you can measure
5. **Schedule your check-in**
6. **Claude comes back** each time and asks how it's going

![Walkthrough: switch to Claude Code, install with one message, answer questions in Grill mode, get a scoreboard, schedule a monthly check-in, then Claude asks about progress each month](../../assets/yearly-resolution-demo.gif)

[Watch it as a video](../../assets/yearly-resolution-demo.mp4) (1 minute, no sound). The screens are illustrations with steps shortened, and the person is made up.

## Install in Claude Desktop

No terminal needed, but you do need to **switch to Claude Code**. This install message doesn't work in Chat or Cowork.

1. Open Claude Desktop and switch to Claude Code: select the code icon (`</>`) at the top of the sidebar. In some versions it's a tab called **Code**.
2. Under the message box, pick any folder and choose **Local**. A cloud session won't keep the skill.
3. Copy this, paste it into the message box, and send it:

   ```
   Install the yearly-resolution skill from https://github.com/Datayolk/skills into my ~/.claude/skills/yearly-resolution folder
   ```

4. Approve the steps when Claude asks.
5. Start a new session, choose the folder where you want to keep your goals, and type:

   ```
   Help me set my goals for 2027
   ```

You can also type `/yearly-resolution`. Claude replies in the language you write in, so Thai works too: `ช่วยตั้งเป้าหมายปี 2027 หน่อย`

The same message works in Claude Code in your terminal.

<details>
<summary><b>Use it in the Chat tab or on claude.ai instead</b></summary>

<br>

The message above installs the skill on your computer, for Claude Code. To use it in regular chats, add it from the Plugins page:

1. Select **Plugins** in the sidebar. If you see **Customize** instead, select it, then **Plugins**.
2. Select **Add**, then **Add marketplace**, and paste `Datayolk/skills`.
3. Find **yearly-resolution** and select **Add**.
4. Start a new chat.

On a work account, an admin may have turned off adding marketplaces.

</details>

<details>
<summary><b>Install as a Claude Code plugin</b></summary>

<br>

```bash
claude plugin marketplace add Datayolk/skills && claude plugin install yearly-resolution@datayolk
```

</details>

<details>
<summary><b>Update, or fix a problem</b></summary>

<br>

To update, send:

```
Update my yearly-resolution skill in ~/.claude/skills/yearly-resolution from https://github.com/Datayolk/skills
```

| Problem | Try this |
| --- | --- |
| Claude answers without using the skill | Start a new session, then type `/yearly-resolution` |
| `/yearly-resolution` isn't in the list | Check that `SKILL.md` is directly inside `~/.claude/skills/yearly-resolution` |
| It works in Code but not in Chat | Chat needs its own install. See the steps above |

**Where the files are:** the skill is the folder [`skills/yearly-resolution`](skills/yearly-resolution). Copy all of it, including `assets` and `references`.

</details>

## What to say

| You want to | Type |
| --- | --- |
| Set new goals | `Help me set my goals for 2027` |
| Check goals you already wrote | `Review my resolution. Is it clear enough?` |
| Check in | `Check in on my goals for this month` |

For the last two, attach or paste your resolution.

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

## What you get

- **Your resolution:** goals, strategies, and your story to reread at the end of the year
- **A one-page scoreboard:** every goal in one table
- **Review forms:** weekly, monthly and quarterly

See a [full example](skills/yearly-resolution/references/example.md) from Nina, a made-up person.

## Good to know

- No other apps are needed, and Claude replies in the language you write in.
- A resolution is personal. Check what is in it before you share it.
- It doesn't recommend specific investments, and it doesn't replace a doctor or other professional.
