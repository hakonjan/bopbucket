---
name: Bopp Party
description: The music quiz where you pick the songs
colors:
  room: "#2a0c20"
  lift: "#46193a"
  lift-hover: "#582349"
  line: "#6b3459"
  cream: "#fff3df"
  soft: "#dfbfd2"
  ink: "#240819"
  groove: "#4a1f3d"
  shadow: "#12030d"
  panel: "#dcb0f5"
  panel-lift: "#efdcfa"
  panel-line: "#b684d3"
  panel-soft: "#4a1f40"
  panel-accent: "#7a2f98"
  card-song: "#ffa9d2"
  card-artist: "#8f5cff"
  card-album: "#76bcff"
  card-year: "#ffc83d"
  card-player: "#74d38f"
  card-decade: "#c8f744"
  card-waiting: "#ff6a4d"
  danger: "#ff6a4d"
  danger-text: "#ff8f78"
  icon-purple: "#b65fd0"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(32px, min(11vw, 7dvh), 56px)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 850
    lineHeight: 1.08
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 850
    lineHeight: 1.08
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.4
  button:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.15
  note:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  thumb: "10px"
  bar-button: "12px"
  message: "14px"
  control: "16px"
  chip: "22px"
  card: "26px"
  panel: "28px"
  pill: "99px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
components:
  button-main:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "60px"
    padding: "0 16px"
  button-main-on-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    height: "60px"
  button-second:
    backgroundColor: "{colors.lift}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    height: "52px"
    padding: "0 16px"
  button-second-on-panel:
    backgroundColor: "{colors.panel-lift}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "52px"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "60px"
  input:
    backgroundColor: "{colors.lift}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    height: "54px"
  song-card:
    backgroundColor: "{colors.card-song}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  count-pill:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
  join-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  message:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.message}"
    padding: "12px 14px"
---

# Design System: Bopp Party

This brief is written for AI agents. Use it for anything Bopp Party shows to people: game screens, ads, social posts, posters, slides, emails.

**How to use it**

1. Read [PRODUCT.md](PRODUCT.md) for what the game is and which claims are true.
2. Look at the pictures: [phone screens](design/screens-phone.png), [laptop screens](design/screens-laptop.png), [example ad](design/example-ad.png). In the screens, drawn tiles and a person symbol stand in for real album covers and photos. "Dancing Queen" by ABBA on the start screen is a real song: never copy it into an ad.
3. Load the skills **impeccable** and **ui-ux-pro-max** ([AGENTS.md](AGENTS.md) says how).
4. For a game screen, read everything except Ads and Graphics. For an ad or graphic, read Overview, Colors, Typography, the song card, the record, the fan, Voice and [Ads and Graphics](#ads-and-graphics), and start from [design/kit.html](design/kit.html).
5. Run the [final check](#final-check) before you deliver.

**When sources disagree:** the owner's latest words, then the live code in `index.html`, then this file, then the skills, then your own taste. The skills are there for craft (contrast, spacing, states, motion). They must not change the palette, the font or the layout. ui-ux-pro-max will suggest a new palette and font pairing if you ask it for a design system: don't ask it for one, use its `--domain ux` search instead.

**If you change the design in `index.html`, update this file in the same pull request.**

## Overview

**Creative North Star: "A loud card in a dim room"**

A living room at night, halfway through a party. The room is dark plum. Album covers drift by, dimmed. In the middle sits one big, bright card with a record on it, and everyone is looking at it.

Everything follows from that. The room stays dark and quiet so the card can be loud. Text is huge because people read it from the sofa. Controls are few and thumb-sized, because the person pressing them is holding a drink and talking.

**Key Characteristics:**

- One bright card is always the hero. Never two competing ideas on a screen.
- Flat, solid color. No gradients as decoration, no glass, no glow, no neon.
- Very heavy, wide type, set tight.
- A little crooked: cards that are dealt or fanned are tilted by 1.5 to 6 degrees. Controls, headlines and running text are straight; only what is printed on a card tilts with it.
- Funny in the words, not in the drawings. No mascots, no confetti, no emoji.

**It must not look like:** a neon nightclub, a Spotify or Kahoot copy, a children's quiz, a startup landing page, or purple-gradient "AI" design.

## Colors

A dark plum room, cream controls, and one loud card whose color carries meaning.

### Primary: the room

- **room** (#2a0c20): every background. Never pure black, never gray.
- **lift** (#46193a): secondary buttons, inputs and list lines on the room. Hover is **lift-hover** (#582349).
- **cream** (#fff3df): text on the room, the main button, the join card. It is the "white" of this brand. Pure #ffffff is only the hover of a cream button.
- **soft** (#dfbfd2): secondary text on the room.
- **ink** (#240819): all text on cream, on panels and on every card color. It is the "black" of this brand.

### Secondary: the card colors

Each color means one thing to guess. The card also says it in words, so nobody has to rely on color.

| Token | Hex | Meaning | Words on the card |
|---|---|---|---|
| card-song | #ffa9d2 light pink | Song name | Guess the song name |
| card-artist | #8f5cff deep purple | Artist | Guess the artist |
| card-album | #76bcff blue | Album | Guess the album |
| card-year | #ffc83d yellow | Year | Guess the year |
| card-player | #74d38f green | Player | Guess who added it |
| card-decade | #c8f744 lime | Decade | Guess the decade |
| card-waiting | #ff6a4d orange | No question: before the first song, the scores and the winners | Who's first? / You're in, Leo / Leo is in the lead |

Yellow, blue, purple, green and pink are the five colors of a printed Hitster bingo card, in our own shades. The owner plays with one, so keep these five and keep them easy to tell apart from across a room, also on a projector. A projector washes colors out and pulls purple toward pink (seen at a real game on 2026-12-27), so the purple is deep and leans to blue, the pink is light, and green and blue are clearly apart. Lime is ours, chosen because it stays as far from the others as they are from each other, also washed out. When you change one, compare all six washed out and with less blue, and keep ink text on it at 4.5 to 1 or more. The card before the first song is orange because orange is not on the bingo card. The purple of the artist card is stronger than the light purple of the panels: don't mix them up.

### Tertiary: the light purple panel

**panel** (#dcb0f5) is for boxes that lie on top of the covers and ask for a decision: the start box, warnings, onboarding notes, the laptop menu. Inside a panel the roles flip: text and main button are ink, the main button's text is cream, secondary buttons and inputs are **panel-lift** (#efdcfa), secondary text is **panel-soft** (#4a1f40), lines are **panel-line** (#b684d3), and the accent for text selection and the typing cursor is **panel-accent** (#7a2f98).

### Small roles

- **danger** (#ff6a4d with ink text): only the button that confirms deleting or removing something. **danger-text** (#ff8f78) for "Exit and delete Bucket" on the dark menu. The orange is shared with the card before the first song. A warning lies on a dimmed screen, so the two don't compete.
- **groove** (#4a1f3d): the rings in the record.
- **shadow** (#12030d): the color of every shadow and of the dimming behind dialogs.
- **icon-purple** (#b65fd0): the app icon only.

### Named Rules

**The Color Means Something Rule.** Never use a card color as decoration, and never put a question on the wrong color. A yellow card asks for the year, always, in ads too. A new kind of question needs a new color and the owner's yes.

**The Ink On Color Rule.** Text on a card color, on cream or on a panel is always ink. Cream or white text on a card color fails contrast.

**The One Loud Thing Rule.** One card color per view. Three exceptions: the fan on the start screen (yellow front, green back), the pile before the first song, and the two lists of all the colors: in How it works, and What to guess on the create screen. In ads, both cards of the fan have the same color.

## Typography

**One font: Archivo**, the variable version with weight 100 to 900 and width 62 to 125. It is stored in `vendor/` (`archivo-latin-full-normal.woff2`, plus `latin-ext` for Icelandic and other letters). It is also free on Google Fonts under the name Archivo; pick the version with the width axis. Never add a second font. The one handwritten word is "Party" on the start screen, see [Other graphics](#other-graphics): it is a drawing, and nothing else is written that way.

The voice comes from width and weight, not from a second family. CSS: `font-weight:850; font-stretch:118%; letter-spacing:-.02em; line-height:1.08`. In tools without variable fonts, use **Archivo Expanded ExtraBold or Black** for headings and plain **Archivo** for the rest.

### Hierarchy

- **Display** (850, width 118%, 32 to 56px, line height .98): the name "Bopp" on the start screen. "Party" beside it is a drawing, not a font.
- **Headline** (850, width 118%, 32px): the one question or statement of a screen.
- **Title** (850, width 118%, 20px): Bucket name, section headings.
- **Card question** (850, width 118%, 8.6% of the card's width): "Guess the year".
- **Card answer** (900, width 108%, 9.5% of the card's width, line height 1.04): the song name. The artist is 700 at 6%. The facts are 4.4%, labels 500 and values 750.
- **Body** (500, 17px, line height 1.4). **Note** (500, 15px, soft). The smallest text on a screen is 14px.
- **Buttons** (700, 17px). The main button is 800, 19px.
- **Numbers** that change or are read aloud (pin, countdown): 900, `font-variant-numeric:tabular-nums`. A pin is written with a space in the middle: 123 456.
- **The site address**: 800, width 72% (narrow), so it fits on one line.

**Rules:** Sentence case everywhere, never all capitals except the "OR" between QR and pin. Headings are balanced (`text-wrap:balance`). A long name gets smaller; it is never cut with dots if it is the answer: the song name, artist, album and player wrap to more lines instead. Text is sized so its longest line fits the column it stands in, and not only the window. No label or kicker above a heading.

## Layout

One question per screen, and one clear next step, always at the bottom on a phone. If a screen needs explaining, remove something from it first.

- **Phone** (up to 859px wide): one column, at most 500px wide, 16px side margin plus the safe areas. Header 48px, then the card or content, then the main button at the bottom. Everything that isn't the next step goes in the menu.
- **Phone header during a game:** Bucket name on the left, with "3 people, 3 songs" under it until the first song. On the right "QR" (only once a song has played), the feedback button (a speech bubble) and the menu button. On the QR card the menu button becomes an X.
- **Player's phone, once in:** the Bucket name on the left (up to two lines), then "QR", the feedback bubble and "Exit". Below it only the card.
- **Laptop** (from 860px wide and 501px high): two big cards, the song card and the join card, and one slim 44px bar on top with small controls: the name on the left, the links and full screen on the right, and pause in the corner. No empty gap between them. Skip only shows while people guess, to the left of the links, so nothing in the bar moves when it comes and goes. The cards are read from across the room; the bar only by the person at the laptop.
- **TV** (from 1800 by 900): the laptop layout, 1.5 times bigger.
- **Phone held sideways** (up to 500px high): two columns, tighter. During the game the card fills the left side, laid out like the wide card on a laptop, and the guess and the buttons stand beside it. This is also what a TV shows when a phone is mirrored to it, so the card gets nearly the whole width and the column beside it is narrow: QR and menu on top, the big button and the small ones below. Only a host who plays, and the end of the game, need the wider column.
- **Gaps:** 12px between blocks, 8 to 10px between controls that belong together, 14 to 20px inside boxes.
- **Touch:** nothing you press is smaller than 44px high. Main buttons are 60px, others 52px.

**The wall:** behind every screen, three equal rows of square album covers drift slowly sideways (110 and 140 seconds per round, the middle row the other way). A layer of room color lies on top: 50% on the start screen, 75% during the game, so text on it stays readable. In graphics, replace the covers with the drawn tiles from the kit.

## Elevation & Depth

Flat. Depth comes from the dark room against solid cards, not from effects. There are only three shadows:

- **Lifted card** (`box-shadow:0 12px 40px #12030d99`): only tilted cards that lie on the wall.
- **Note** (`box-shadow:0 12px 34px #12030d80`): onboarding notes.
- **Pile card** (`#12030d66`, sized with the card): the small cards in the pile before the first song, so cards of the same color stay apart.

Behind a dialog the screen is dimmed with `#12030dcc`. Straight cards, buttons and panels have no shadow. Never add blur, inner shadows or colored glow.

## Shapes

Big, soft corners on everything, and circles for the record, faces and icon buttons.

- 26px: song card, join card, dialogs. 28px: the start panel (on a phone only its top corners, because it is attached to the bottom edge).
- 16px: buttons and inputs. 22px: chips. 12px: small buttons in the laptop bar. 10px: song thumbnails. 99px: pills.
- Small tilted cards in a graphic: the corner is 5.5% of the card's height. Card proportions are 5 wide to 7 high. In the game on a phone the card may grow to 5 by 7.6, so the cover has room.
- No borders around boxes. A 2px cream border only marks a focused input.

**Icons:** drawn as SVG on a 24 by 24 grid, line only, 2.2 thick, round ends and corners. They are `<symbol>`s at the top of `index.html`; reuse those, and draw new ones the same way. Without the repository at hand, take them from https://raw.githubusercontent.com/hakonjan/bopify/main/index.html. No icon library, no emoji.

## Components

### The song card (the signature)

The whole brand in one object. It has a front (the question) and a back (the answer), in the same color.

- **Front, top to bottom:** count pill "Bop #2 of 14", the question, the record, "Tap the card to reveal". On a laptop the record is on the left, and the count pill sits right above the question on the right.
- **The count pill** always belongs to the biggest text on the laptop card: right above the question on the front, right above the song name on the back, same column and same size. So it never floats alone and is easy to find after the turn. On a phone it is in the top right corner of the card on the back, mostly beside the cover.
- **Back, top to bottom:** the whole album cover and a small record with the face of whoever added the song on its lower right corner, song name, artist, a thin line, then Album, Year and Added by in one size, and last the Apple badge. Always this order.
- **The face record:** the record from the front comes back small, with the photo of whoever added the song as its label. Ink vinyl with two thin groove rings and the soft light wedges, a thin cream rim, then the photo (78% of the record). Never a rim in the card's color: ink outside and cream inside stand out on every cover, light or dark. 42% of the card's width on a phone and 21% on a laptop, hanging slightly over the edge of the cover. Two or three people who added the same song get smaller records that overlap by an eighth, so no face is covered. Without a photo there is only the cover, without a cover the photo takes its place. **Never crop the cover.** On a phone it is a whole square in line with the text, as tall as the text leaves room for, and the record sticks out on its right like from a sleeve; on a laptop it is a whole square beside the text.
- **Only one side is seen at a time.** It turns edge-on, and the other side turns up from there. Never show both sides of one card, except in the fan. In the code both sides are always painted, so the turn has nothing left to draw: don't go back to showing and hiding them with `display`.

### The Apple badge

Every song, clip and cover comes from Apple. So the last thing on every back is Apple's own "Listen on Apple Music" badge, small, in the bottom right corner of the card. On a laptop the corner is right above the button. It has a line of its own, apart from the facts.

- **Only there** (the owner's wish, 2026-12-29): the revealed side of the card is the only place in the game with the badge. Not the start screen, the bar, the menu, the start card, the winners or the card to share.
- **The file is Apple's:** `vendor/listen-on-apple-music.svg`. Never edit it, recolor it, crop it, take out the words or write "Listen on" beside it. No shadow, no glow, no rounded frame of our own.
- **It lies still.** Apple doesn't allow the badge to be turned, tilted or animated. So it shows only while the revealed card lies flat: it is there the moment the turn has ended, without a fade, and gone before the card moves again. Its place is always kept, so nothing jumps. Everything that moves the whole card must go through `holdBadge()` in `index.html`.
- **Size:** 34px high on a phone, up to 4% of the card's width on a laptop, never under 30px. Free space of at least a tenth of its height on all sides. One per screen, smaller than the picture and the song name.
- **It always links** to that song in Apple's store. The link is the answer, so it never exists on the front or on a player's phone before the reveal.
- Don't put back "Want the whole song?" or "Preview provided courtesy of iTunes" on the card without asking the owner. That credit is on the Privacy page.
- **Lists with covers** (search, a player's songs, the AI's songs) end with the note "Songs and covers provided courtesy of iTunes".
- **Don't suggest that Apple sponsors, approves or works with Bopp Party.** The Privacy page has the trademark line. Don't use Apple's logo or the music note on its own.
- Checked December 2026: [Apple Music guidelines](https://marketing.services.apple/apple-music-identity-guidelines), [Search API terms](https://performance-partners.apple.com/search-api).

### The record

A circle in ink with five thin groove rings, two soft light wedges, and a cream label with one dark arc that makes the spinning visible. Before the first song the pile stands in its place. While guessing, the seconds left stand in the label instead of the dot, and a cream ring around the record empties clockwise. In the last five seconds the label turns ink and the number takes the card's color. Copy the SVG from the kit; don't redraw it.

### The pile (before the first song)

The wait has a job: **suspense**. People should suspect each other before the first song plays. The same orange card is on the host's big screen and on the phone of every player who is in.

- **The pile:** one small face-down card per song, with a mini record and a small soft shadow, tossed from the seat of whoever added it. More songs make the pile wider and fuller, up to 60 cards. The count pill says "14 songs". The cards have the colors of the questions in this Bucket, in turn, so a Bucket that only asks for song and artist has a pink and purple pile. The order is fixed and never follows the real question of a song, which isn't picked yet.
- **The seats:** a circle per person around the pile, with the photo, or the first letter of the name in cream on ink. The whole name is under them when there is room, on two lines if it has several words, because a name can be a team. Someone still choosing songs is at 45% opacity and named at the bottom: "Anna is picking songs". There are always at least five seats, and at most 16; the last one then says how many more there are.
- **The headline** says "Leo is in" for 4 seconds. Otherwise it changes every 8 seconds, and takes turns: first something about this Bucket (a rumor or a question: "Somebody went back to the 60s" / "Two of you added the same song" / "Who's hiding a guilty pleasure?"), then a line that is the same in every Bucket. Those are party sayings ("They say the quiet one has the worst taste"), music facts, quotes, and what you can do on Apple Music, in words only. They are the list `LINES` in `index.html`.
- **Facts and quotes** are about real people, so each one needs a source with the exact words, noted beside it in the code. No insults of groups, no swearing, nothing about illness, crime or private lives. If you can't find the source, leave it out. The one exception is the Ye line about the bee, which the owner asked for without a source. Never use them in ads.
- **Apple lines** only promise what Apple Music's own page says. No superlatives, and nothing that sounds like Apple sponsors the game.
- **Size:** a line of up to 26 characters is full size, up to 32 is 88%, longer ones and quotes are 66%, at most about 55 characters. Who said it stands under the quote at 50%. The box keeps its height, so the pile never jumps.
- **Never spoil.** A rumor never names a song, an artist, or a person. (Facts and quotes may, because they are the same in every Bucket and say nothing about this one.) It needs five songs from two people, and new songs only count once two more people have added theirs, so the timing doesn't give anyone away. Never show how many songs each person added.
- **On a phone that hosts** the join card keeps the screen. One row above "Play first song" shows up to five faces and who is still picking. It opens the People page.

### The states of a game

| State | Card | Main button |
|---|---|---|
| Start is pressed | the same, dimmed behind the panel with the game's length | "Play first song" on the panel |
| Nobody yet | orange, "Who's first?", empty seats and two faint cards | "Waiting for songs", disabled |
| People and songs arrive | orange, the pile with everyone around it, and a rumor | "Play first song" with a play icon, once there is a song |
| Question first, 2.4 seconds | question color with only the count pill and the question, as big as it fits. No record, no sound | "Play now", for a host who doesn't want to wait |
| Guessing | question color, front, countdown | With points "Answers: 3 of 5", an outline that can't be pressed, because nobody sees the answer while others are guessing. Without points "Reveal". A small "Skip" beside it |
| Time is up, about a second (up to 3 with points) | the same, "Time's up!". Then the card turns by itself | "Time's up! Reveal", for a host who doesn't want to wait |
| Revealed | same color, back | With points "Next song in 16", counting down. Without points "Next song" |
| Between songs, only with points | the orange score card | "Next song in 8", the same count going on |
| After the last song | the last card stays | Two equal main buttons: "Share your card" (host who plays) or "Share the result" (laptop), and "New round, new songs". On a phone Share is where the big button always is, and the new round comes under it. On a laptop both are on the card. Exit stands in the corner of the phone, quiet and underlined, where the players have theirs, and asks first |

**One button for the whole game.** Play first song, Reveal, Next song, Reveal: always the same button in the same place, so the host never looks for it. On a phone it is the cream button under the card. On a laptop it is an ink button along the bottom of the card itself, on both sides, also before the first song, and the bar keeps only the small Skip and pause. It gets lighter when the mouse is on the button itself, not anywhere on the card. Tapping anywhere else on the card still turns it. A second tap within 0.6 seconds of a new song doesn't count, so nobody gives the answer away by accident.

Friends can join and add songs in every state. A player's phone shows the same card without buttons.

**No big screen needed.** The host may have only a phone and a speaker, so a player must never need to see the host's screen. Whatever a new feature tells the room, it also tells every player's phone, at the same moment. Besides the card, a player's phone says:

| When | Words |
|---|---|
| Before the first song | "Waiting for host to start", or who is still picking songs |
| Guessing | "Shout out your guess", then "Time's up!" (with points "Time's up! Last guesses") |
| The host pressed pause | "The host paused the song" |
| Last song revealed | under the card: "That was the last song. What's next is up to the host.", with the main button "Share your card" |
| After Exit, on the start screen | "Back to Friday party" as the main button, for 12 hours or until the Bucket is deleted |

**A host on a phone plays too.** They have no second phone to join from. "Add your songs" stands beside "Play first song", quieter and just as big, and in the menu, until they are in. It is the same three steps as for a player, with "Not now" instead of "Exit", and ends on the host's screen. The People page then says "In" or "Picking songs" and not how many songs each person added. On a laptop the host stays out of the game.

Players' screens stay awake while they are in a Bucket. A phone that was locked anyway shows the current card again within about 3 seconds of unlocking.

### The question first

People want to know what to listen for before they hear anything. So every song, also the first one, starts with a short silence and only the question, in two lines: "Guess the / album". Then the lines move up to their usual place, the record is put on and the music starts, all on the same card. Picture: [design/question-first.png](design/question-first.png).

- **2.4 seconds** from the press to the music: time to look up and read four words. If the clip is slow to load, the question stays until it is ready.
- **It never costs a press.** A tap on the card or on "Play now" starts the music at once. It never turns the card, and neither does a second tap within 0.6 seconds after the music starts.
- **Every phone shows it too**, and leaves it when the host's music starts.
- **It is not a new screen or a separate card,** and there is no spinning wheel: a wheel shows all the colors while people wait for one, and is slow the tenth time.

### Sound

Everything is heard on the host's device only. Players' phones are silent. The game's own sounds are made in the code, from the same few bell notes, so they sound like one family. Nothing else beeps.

| When | What is heard |
|---|---|
| The start screen, and waiting for the game to start | A DJ set of 16 well-known party songs, as Apple's clips, streamed. All are brought to 124.5 beats a minute, and neighbors have keys that fit. Every 11 bars, about 21 seconds, the next one comes in on the beat, first without its bass. The bass changes hands a bar later, and the old song leaves through a rising filter. Quieter than the clips in the game. It opens with a different song each time. It starts with the first tap or key, because browsers allow no sound before that, and goes on without a break into the Bucket. Guests' phones stay silent: it stops for whoever types a pin. It never just stops or jumps: it fades out over the first 2 seconds of the first question, sooner if the host starts the clip sooner. When it has to be silent for a while (turned off, another app, a locked phone, a call), it fades out, and later fades in again from the same place in the set. The speaker button in the top corner turns it off and on, and the device remembers it. To change a song, measure its tempo and first beat again: the list is `SET` in `index.html` |
| The last 5 seconds | a short tick each second, the last one higher. The clip fades out in the last 1.2 seconds, so it doesn't just stop |
| Time is up | the bell: the chord the ticks lead to, struck twice. Only when the time really ran out, never when the host reveals early |
| The card turns | a short swish while it turns and a soft knock as it lands, also when the host reveals early. Then the clip starts from its beginning, every time the card is turned, to either side |

**The card turns by itself** about a second after the bell, so the bell leads straight into the turn. With points it waits up to 3 seconds, or until every guess is in, because a phone can be a second behind and people are still choosing. When all guesses are in earlier, it turns then, see [Points](#points-beta). Playing the clip again calls it off until that is over. A tap on the big button within a second of the turn doesn't count, because it was meant as Reveal and the button already says Next song.

### Creating a game

Often on the big screen while guests watch, so it also has to tell them what the game is. Picture: [design/what-to-guess.png](design/what-to-guess.png).

- **One line explains the game** before anything is asked: "Players add songs, then guess what plays and who added it." Without it, "Songs per player" and "The player who added it" mean nothing to someone new.
- **It says game, not Bucket,** from "Host a game" until the game exists: headings, buttons, notes, errors and the name the field suggests ("Leo's game"). A new host doesn't know yet what a Bucket is (the owner, 2026-12-30). How it works says game there too.
- **The order:** "Create a game" and the line about it above everything. On a phone then the name ("Name your game"), "What to guess" and the rest; sideways the name stands beside the heading. On a laptop the heading goes across the whole width, "What to guess" is the left column, and the name is first in the right one. After the name come songs per player, theme, and the buttons.
- **The Privacy page** has short sections with headings like How it works, links in the color of the text, and plain words. EU law decides what it must contain (GDPR, Article 13), so don't shorten it for looks. When the game stores something new, or somewhere new, change the page in the same pull request.
- **No line under the name field.** The Privacy page says that the name is saved. The owner took that line out, don't put it back.
- **No choice between points and no points.** Every new game has points (the owner, 2026-12-30). See [Points](#points-beta).
- **"Better too many: you can shorten the game later."** stands in the same box, because a host can take songs away at Start but never add more.
- **How long it takes** is one small line under "Songs per player": "4 songs take 3 minutes". No table of lengths: the owner found it hard to read.
- **Theme** limits which songs can be added. It is called theme, never constraint, limit, filter or rule. One row, "Any song" from the start: Any song, Category, Years, Artist. Category has nine to tap: Movies, Kids, Pop, Rock, Hip-hop, R&B and soul, Dance, Country and Icelandic. Phones then only let songs from it be picked. Only the chosen one opens its fields. Years has the decades to tap and From and to for any other years, or a single one. Artist has to be tapped in the list, so the phones know exactly who is meant. No theme in the host's own words: nothing can check it, so the owner took it out. Buckets made with one before still show it.
- **What a theme makes pointless goes dark** in What to guess and says why: "Always ABBA", "Always 1990s". Years off can't get so high that one guess is always right.
- **What to guess is always open.** Each question is a strip in its card color with ink text and an ink tick. Taken out, the strip goes dark and only the edge of its box keeps the color, like a card turned over. Never a small dot of color on a purple row. No summary of what is chosen, the colors say it.
- **The years stand in the Year strip:** minus, "2 years off", plus. 0 to 10, and 0 says "Exact year". Never call it radius, range or margin. No example under it.
- **The card says it too,** small and right under "Guess the year": "2 years off is fine", or "Only the exact year counts". It is there from the first moment, on the host's screen and on every phone, with and without points.
- **Fair between players:** each player's songs all get different questions, as far as there are enough of them, and overall every question comes about equally often. The same one doesn't come twice in a row, unless a player would otherwise get it twice.
- **A question that is not ticked never comes.** If the only ones left don't suit a song, the game asks one of them anyway. A new round keeps the choice. The last tick can't be taken away.
- **On a laptop** the six strips are stacked on top of each other on the left, and the name and the settings stand on the right. The owner prefers the stack to strips side by side. On a phone held sideways the first four strips share a row, and Year and the player share the next. On an upright phone everything is below each other, with the four short strips two by two. Everything is left-aligned.
- **The QR comes after "Create game", not before.** Until then the theme and the number of songs can change, and somebody who joined early would pick songs that don't fit. On a big screen the button therefore says under its name "Then everyone joins with a QR or pin", because a room that watched the host asked where the QR was (2026-12-30). Phones leave the line out: nobody else sees them.
- **The cursor starts in the name field** only with a mouse. On a phone the keyboard would cover What to guess.

### Guess the decade

Lime, and the only question without a color on the printed bingo card the game began with. With points, all eight decades from the 1950s on are there to tap, so the choice gives nothing away. Songs from before 1950 get another question.

### Points (beta)

Every new game has points. "No points" is no longer offered, and no text in the game mentions it (the owner, 2026-12-30). The code for it stays: the choice (`ptsPick`) is only hidden on the create screen, and a Bucket made without points before that still works as if points didn't exist. What this document says about games without points is about those. The small "Beta" pill stands at "Points" in How it works until the owner says it is ready. Picture: [design/points.png](design/points.png).

**The rules:** a right guess is 1000 points at the start of the song and sinks evenly to 500 when the time is up (the owner's wish, 2026-12-28: a number up to 1000 by speed, so that the winners always come as third, second and first). Never under 500, so knowing beats guessing fast. A wrong one is always 0. The time is read from the countdown on the player's own phone, so a slow connection costs nobody anything. **The first answer counts** and can't be changed (players asked for it, 2026-12-30), so nobody taps back and forth. After the time is up it stays 500, also if the clip plays again. **Every place has one person:** with equal points, whoever was faster with the right guesses is ahead. Whoever added the song guesses like everyone else and gets the point too, so it pays to add songs you know. Any album Apple lists the song on counts, and a year can be as many years off as the host allows. The host is the referee and can change any point.

- **Guessing** sits under the card on every player's phone, the same four answers in the same order for everybody, from the moment the question is there. Pictures: [design/four-answers.png](design/four-answers.png).
  - **Four answers** in two rows of two, at least 68px high. One tap sends, and that is final. The chosen one is cream with ink text, and the others fade. They are never in the card colors, because those mean what to guess. The laptop's card doesn't show them.
  - **The year is a roll,** never typed. It always starts at 2000, so it gives no hint. The button beside it says what it sends, with both words equally large: "Send 1987". When the roll first comes to rest, the button swells a little once, because somebody asked "How do I send?". After that the roll is still and shows only the sent year. A year that was rolled to but not sent counts at the reveal.
  - **Who added it** has faces beside the names. Only whoever added the song sees their own name. For the others another one takes its place.
  - **No reveal while somebody is still guessing** (the owner, 2026-12-31). Until every answer is in or the time is up, the big button is an outline that says "Answers: 4 of 6", and a tap on the card does nothing. So a game can't get stuck, the card can also be turned when the clip won't play, and 45 seconds after the music started, whatever has happened to the phones or the sound.
  - Whoever added the song has the same buttons, with "This one is yours, so it should be easy" under them, so nobody can tell by looking at their hands.
  - **What it is worth now** stands in the line under the answers: "Tap your answer for **874 points**". The number runs down with the countdown, without any other movement, and screen readers don't read it. After the tap: "Sent for 874 points".
  - **When every answer is in, the card turns by itself,** about a second after the last one, and never before four seconds of music. Whoever let three songs pass is not waited for.
- **The wrong answers** have to fit the song as well as the right one, look the same (no "(Remastered)" on one of them), and never be right too. Song: others by the same artist, well-known ones first, then the same album and time. Album: others by the same artist that don't have the song on them, never a "Best of". Artist: the same kind of voice, language, genre and time. Who added it: the people whose own songs are most like this one. A song without three good wrong answers gets another question.
- **What a song gave** stands beside the score in a small ink pill: "+874". On a narrow phone it stands under the score, so names keep their room. From 10,000 on, numbers have a comma.
- **The score card** comes between two songs, on every screen at once, dealt like a song card. It is orange, because it asks nothing. The best is on top, a darker bar shows how far everyone is, and rows move to their new place. Under each name stands what that person guessed: people laugh about that more than about the score. Your own row is ink. It goes on to the next song by itself after 8 seconds, so it costs no press.
- **The host never has to press Next song** (the owner, 2026-12-31). The answer stays for 8 seconds, then the score card for 8, and the button counts through both: "Next song in 16". A press goes on sooner. The count stands still while the host has paused the clip, has a page open, reads the first-time note or has turned the card back; then the button only says "Next song". After the last song nothing goes on by itself: the winners wait for the host.
- **After the last song** there is no score card. The button says "See the results" and goes straight to the winners. A host who opened the page again after that gets the same button.
- **The winners get a show** on every screen at once, one place at a time. **The host's button brings the next one** (the owner's wish, 2026-12-28), so the room has time to cheer: "Show 2nd place", then "And the winner is...". The button wakes up once the face is out. Every phone follows the host. Pictures: [design/winners.png](design/winners.png). Nothing of what is coming may be seen before its moment, also not at the edge of the card.
  - **The card goes dark** (ink), and the places come one at a time: 3rd, 2nd, 1st. Each number lands big in orange. Then a song that person added starts, and its cover is dealt. For a moment everyone can guess whose it is. Then their face slides out from behind the cover, on the record that was in it, with name and points.
  - **First place takes longest:** the music sinks, a drum roll grows, and with the crash small cards in the game's colors fly up behind the winner. Once, and only for first place.
  - **Then the light comes back:** the orange card, with all three on ink steps, and the winner's song goes on.
  - Only songs that were played in this game are used. Someone without a song gets their record alone, in the middle.
  - Every cover has the song and the artist under it. No Apple badge here.
  - The host can skip with the skip button. There are no buttons but these two, and players don't see their own place, before the show is over. The sounds come only from the host's device.
  - With `prefers-reduced-motion` the same moments come in the same order, but nothing flies, slides or spins.
- **Then the main button is "Share your card"** for every player. The host has the same two main buttons as in a game without points: Share and "New round, new songs".
- **The card to share** ([design/share-cards.png](design/share-cards.png)) is a picture, 1080 x 1920, drawn on the phone itself: one tilted card on drawn tiles. On it are the cover of a song this person added, their face on a record beside it, the place, their name, one line about something that really happened ("Said Toto. It was ABBA"), the points, and at the bottom the song and the artist. No Apple badge. Its color is what that person was best at, so the color still means something. It never holds another player's name. If the cover can't be loaded, the face gets its place.
- **"New card"** deals another one: another song and cover, another line, another background, tilted the other way. The old card goes out to the left and the new one comes in from the right, so nobody misses it. A line about one of the person's own songs comes with that song's cover.
- **The host's version** has the top three with first letters, never photos or covers, because players were told that only people in the Bucket see who added what.
- **Without points** (`design/end-of-game.png`) the card is about the person's own music taste, made only from the songs on their own phone. It is orange, because there was nothing to be best at. The pill says how many songs, the line is a remark ("Added ABBA twice", "Lives in the 80s"), and the facts are Oldest, Newest and Mostly (the genre). A laptop host gets the same about all songs together, with one of the covers and no names or photos.
- **The share button can't be hit by a double tap on Reveal.** It comes to the same place, so it waits a second.
- **The share screen** shows the picture, one main button "Share" and under it "Pick Instagram to put it in your story". Then three small ones: "New card", "Save" and "Copy link", for Instagram's link sticker. A web page can't open the story editor with a picture in it, only the phone's own share sheet can, so never promise "Share to Instagram" on a button. Only the picture is shared, without text or a link, because some phones then share the link and drop the picture.
- **The picture leaves room for Instagram:** name, card and address stay clear of the top 14% and the bottom 20%.
- **A new round** keeps the Bucket, its name, pin, people and choices, and takes everyone back to picking songs. The players see "New round! You're still in, so just add new songs." beside the empty bucket, until the first one. The host's QR card is always the same and says "Scan to join", also between rounds (the owner, 2027-01-01).

### Game modes

**Put aside for now** (the owner, 2027-01-02): hosts no longer choose a mode, and every new game counts as described in [Points](#points-beta). That is simply how the game works, so no text in the game says "Classic" or "game mode". The code stays (`MODES`, and `modes` is only hidden on the create screen), and a Bucket made with another mode before that keeps it. This section is for the day they come back. Picture: [design/game-modes.png](design/game-modes.png).

| Mode | How it counts |
| --- | --- |
| Classic | A right guess is up to 1000 points. The faster you are, the more you get |
| Bingo | A right guess fills a square in its color. A square is 1 point, four in a row (across, down or corner to corner) 5 more |
| Streak | Right guesses in a row are worth 1, 2, 3, 4 and then 5 points. A wrong one starts again at 1 |
| Halve it | A right guess is 2 points. A wrong one cuts your points in half, rounded down. From darts |

- **A mode only changes the counting.** Questions, answers, the card, the host as referee and the winners stay the same, so nobody has to learn a new game. A new mode has to fit in one short line, or it is too hard for a party.
- **No guess is a wrong guess** for someone who was in the Bucket when the song played. Whoever comes later loses nothing for the songs before.
- **The bingo card** has 16 squares in the card colors, as many of each question as fits, in another order for everyone and a new one each round. It sits beside the result after the reveal, never during the question. An open square is only an edge in its color. A filled one has the whole color and an ink check, so it doesn't depend on color alone. A finished row gets a cream edge.
- **The game picks the square,** the one that gets furthest with a row, so there is nothing to tap. When a color is full, a right guess says "Right, but that color is full".
- **When someone gets a row,** the score card's title is "Bingo for Anna!".
- A mode can't be changed after the Bucket is created, and a new round keeps it.

### The fan (the picture of the game)

Two cards side by side, the way they look on the start screen: a front to the left tilted -6 degrees, a back to the right tilted 4 degrees, overlapping slightly, the back on top. Use it when someone sees the game for the first time.

### Buttons

- **Main:** cream with ink text on the room; ink with cream text on a panel and on the song card. One per screen, full width on a phone.
- **Second:** lift on the room, panel-lift on a panel.
- **Text button:** underlined, soft, 600. For skipping, leaving and help pages.
- **Icon button:** a 48px circle in lift. It always has an `aria-label`.
- **Delete:** danger, and only inside a warning that names what is lost. The safe choice sits next to it and has the focus.
- **States:** pressed shrinks to 97%. Hover (only where a mouse exists) gets lighter on the room. Disabled is 45% opacity and says why in its text ("Waiting for songs"). Focus is a 3px outline with 3px of air.

### Inputs

Typing never takes anyone anywhere: the player presses the button. When all six digits of the pin are in, Join turns into the main button and "Host a game" into a second one.

Filled with lift, 16px corners, 54px high (64px and centered when it is the only thing on the screen). A cream border when focused. The placeholder is a real example ("Friday party", "80s rock for a party"). One input per screen.

### Onboarding

The bar: somebody who has never heard of the game opens the site in a room full of people, and nobody has to ask anything. Picture: [design/onboarding.png](design/onboarding.png). Each thing is told once, at the moment it is needed, and only if the screen doesn't already say it.

**The host** gets short light purple notes in their first Bucket, each beside the real thing:

| When | Note |
|---|---|
| Creating the game, "1 of 3" to "3 of 3" | How it works / Choose what to guess / How long will it take? |
| The QR is there | Get everyone in |
| The first player is in | Start when everyone's in |
| The first song plays | Shout it out! (with points: Tap your answers!) |
| The first card is turned | Leo added that? |

- **Before all of them, beta hosts get a hello from the owner,** in the owner's own words. Icelandic like the rest of the game, with the button for English at the top of every card, see [Two languages](#two-languages). Pictures: [in Icelandic](design/beta-hello.png), [in English](design/beta-english.png). One thought on each card, in large type, because one full card was overwhelming and likely to be skipped (the owner, 2026-12-30). The same day the owner made them shorter still, and had a photo of their face on the first card but took it off again. Each has "Áfram", a back arrow in the top left corner and a bar that shows how many are left: the hello, with the number they are in the row of hosts; what to do when something is wrong, followed by a small note at the Feedback button, "Þessi takki :P"; links to text or call; that the game will cost money; that they get it free; name, email and phone; and a goodbye, which says "Frábært!" to those who left their name and "Allt í lagi, þú um það!" to the others. Then the notes above follow. Once per device, also for hosts who have read the others. Take it out when the beta is over.
- **The form** lights up "Áfram" when all three fields are right. "Nei takk" under it is only a text button. A wrong email or number is explained when the field is left. Phone numbers get their spaces while they are typed: 555 0000, or +45 91 84 03 33 with a country code. In English the country code is needed, and the label says so.
- **After that host's first real game** come the owner's questions, in the place of "How was the game?" and at the same moment. Picture: [design/beta-questions.png](design/beta-questions.png). Nine cards with one question and a text field each ("2 af 9"). Only the first needs an answer, one of three to tap. Then "Gerðu góðverk!" with a link to copy for friends, and "Takk fyrir þig!" with a new game and Share. Whoever said "Nei takk" to the form is asked once more before that, because the free access needs a name, starting at the card about why the game will cost money. The X closes it, and the questions go on from there after the next game. Once it is done it never comes back. The players get the ordinary question, because only hosts get „beta“ access (the owner's decision, 2026-12-29).
- **Words:** always „beta“ in quotation marks, and "notandi", never "tester". In English “beta” user. The badge beside the number is `badge-i`. The hello and the questions stop by themselves after 31 January 2027.
- **The number only goes up when people really play:** at the third song of a game with two people or more, once per device. Until then a new host sees the next number in line.
- **The first note tells the whole game** in three steps, like the guest's invite: everyone adds songs, this device plays them, everyone guesses. Nothing about questions, settings or points comes before it, because a new host doesn't know yet that anyone guesses.
- A tap anywhere or any key goes on, and that press does nothing else: it never starts the game or turns the card. "Skip" ends them all.
- A note that isn't read yet comes back after a reload. One that is read never comes again on that device.
- A host who has done all this gets one more note, about points, in their first Bucket with points.

**A guest** gets the whole game in three steps on the invite, before anything is asked: "Add 5 songs. Keep them secret." / "Hear them all" / "Guess", with the questions of this game as pills in their colors. Under the heading stands "Everyone who plays joins on their own phone.", and under the name field that people who share a phone are a team. While picking, a line under the categories says what everyone is going to guess. Someone who typed the pin sees it too, unless this phone has a name from an earlier game. Once they are in, one note says what happens next, that the page has to stay open, and how long they have. It disappears by itself when the game starts. Nothing covers a guest's phone while a song plays.

### Picking songs

Picture: [design/bucket.png](design/bucket.png). Everyone adds the same number of songs, chosen by the host with the Bucket ("Songs per player", a minus and a plus, 5 to start with). A player can only enter with that number. **The songs are added one at a time, and there is no taking back** (the owner's rule, 2026-12-29):

- **The heading is the task:** "Add 5 songs". It stays the same the whole time.
- **The bucket** stands above the button, always in view: flat orange, a cream handle, dark inside. Up to six covers stick out, each on a small cream card, tilted, and each stays where it fell.
- **A tap on the plus adds the song at once.** Its card lifts off the row, flies over in a curve and sinks behind the front of the bucket, which gives a little. The keyboard goes away first, because it covers the bucket.
- **Beside it** the count, "2 of 5", and one line. Before the first song: "Add songs you know. No taking back." After that: "Favorites first. The last may be cut." With all songs in: "You can't change your name or photo after this." Short answers ("No taking back", "That's all of yours") take the place of that line for a moment, never a place between the search and the results, where they would push the songs away from under the finger.
- **The order is a ranking.** The last song added is the first to go when the host shortens the game. Nothing is dragged.
- **The button says what is missing:** "Add 3 more", quiet, and it leads to the search. It never just looks dead. With all songs in it turns into the main button, "Join the game". Nobody is in before they press it, and only then do the songs reach the host.
- **An empty ring with a plus** can be added, **a cream circle with a check** is in the bucket. A tap on the check shakes the bucket. "In your Bucket", which shows while nothing is searched, is the list with titles, and has no buttons.
- **After the last one nothing moves.** The search and its results stay, the other rings fade, and only the button lights up.
- If the host changes the theme for a new round, songs in the bucket that don't fit go by themselves. If the number got smaller, the first ones go in.

### Categories

Picture: [design/categories.png](design/categories.png). Under the search while nothing is searched, for people who go blank in front of an empty field: "Or pick a category", and tiles three in a row. They replaced a list of six suggestions, because people wanted to choose where to look (a game with family, 2026-12-28).

- **The search comes first,** right under the heading with nothing in between. Its field is cream with a magnifying glass, the brightest thing on the screen until songs are picked. People missed it when it was dark, and again when it stood under the places (2026-12-29). So nothing else there is a cream box: messages are plain text, and nothing new goes between the heading and the search.
- **The tiles:** Party, Movies, Kids, 60s and 70s, 80s, 90s, 2000s, 2010s, Pop, Rock, Hip-hop, R&B and soul, Dance, Country, Icelandic. A phone in Iceland has Icelandic second. All have the same dark color, because the card colors mean what to guess.
- **A tile opens six songs,** with the back arrow and the name above them and "Show others" beside it. The rows look and work like search results. **No two phones get the same ones:** the host gives every player a number, and each phone takes its own six from the same shuffled list. The songs stay while you pick, so two can come from the same six.
- **"More like yours"** is a wide tile on top once something is picked. It follows the songs picked so far, all of them in turn: language first, then the kind of music, the time and the voice. There a tap shows the check for a moment, and then all six change. Nothing is remembered from an earlier game.
- Titles are one line, so the list never gets higher or lower. For a third of a second after a change a tap does nothing, so nobody gets a song they didn't mean.
- **With a category as the theme** it is open from the start and can't be left. Songs that don't fit stay in the search results, dimmed, and a tap checks once more on Apple whether the song is on a soundtrack. **With years as the theme** the decades are gone and the other tiles only have songs from those years. With an artist there are no tiles, because all their songs are there already.
- What belongs in a category: Movies and Kids go by the album and by a list of well-known ones, Kids also by what Apple calls children's music, the rest by the artist. It can be wrong for a rare artist. Party can't be a theme, because nobody can check it.
- **Kids** has songs children sing (Baby Shark, LazyTown, Sesame Street, films they love) and the Disney songs. It took the place of a Disney category, because the owner wanted something for families that is not one company's name.

### How long the game takes

Picture: [design/game-length.png](design/game-length.png). The host doesn't care about a number of songs, but about how long the evening gets. So every number of songs is shown as time, from three real games: 45 seconds per song with points (a real game took 43), 70 without. The two games without points took 78 and 79, but before cards turned by themselves, so 70 is an estimate until there is a newer one. Under 10 minutes it is to the minute, above that to five. It always says "about".

- **When choosing "Songs per player"** one line says "4 songs take 3 minutes". The real length comes at Start, when it is known how many are playing.
- **"Play first song" asks once,** on a purple panel: "About 1 h 40 min", how many songs from how many players, and a field, "Too long? Set the minutes", with a minus and a plus that go 5 minutes at a time (1 in a short game). While the host types, the time and the songs per player change with it: "Now 7 or 8 songs per player. 40 songs stay out, the last ones of each player."
- **What stays out** is as even as possible: always one from whoever has the most, and of theirs the one they added last. Never somebody's last song, and the AI's songs first. Nobody is told which songs, also not the host, because that would say who added what.
- **Every player's phone** says "7 or 8 songs each" under the Bucket's name.

**With a theme** the heading says it: "Add 5 songs from the 90s", "Add 5 songs by ABBA", "Add 5 movie songs". With years, songs from other years stay in the results, dimmed and last, with their year in sight, so nobody thinks the search is broken. A tap on one looks its year up once more, because remasters can have the wrong one, and then either picks it or says "Only the 90s" beside the count. With an artist, all their songs are there before anyone types.

### Joining after the start

- **The new player** picks as many songs as the one who has the most, and the button says "Ask to join with 4 songs". Then they wait on "Asking the host".
- **The host gets a quiet notice:** a small cream button at the top, "Zoe wants in", with the face. No sound, no pop-up, nothing moves, and it waits as long as it has to. On a phone it takes the place of the Bucket's name.
- **A tap opens three answers:** "Let them in" (how much longer the game gets), "Let them in, same length" (how many of the lowest ranked songs make room), and "Not this time".
- **Someone who was in and left** comes back without asking. Someone the host removed or turned down can ask again.

### Coming and going

- **Exit takes the songs along,** and says so first: "Your 5 songs leave with you. You can join again any time. Your phone keeps your picks." The same goes for someone the host removes.
- **Nobody is locked out.** "You were removed" has "Join again" as the main button, and the start screen offers "Back to Friday party". The name, photo and songs are still filled in.
- **A song that is playing is finished,** also when the person who added it leaves. Taking it away would tell everyone whose it was.
- **The number on the card never jumps back.** It counts what was played and what is still to come.
- **After the last song** whoever leaves stays on the podium until the next round.

### Join card

Cream. "Scan to join", QR in ink, a line with the "OR" pill, "Enter the pin at", the address, the pin. The QR and the pin are clearly either/or. Every player who is in can open the same card from "QR" on their own phone, with a Close button, so a big group doesn't line up at the host's phone.

"Copy invite" is for people who are not in the room. One press copies the link and the pin together, as a short message ready to paste. The button says "Copied" for a moment. There is only this one, never separate buttons for the link and the pin. On a laptop it fills the row under the pin, on a phone it stands beside the pin so the QR stays big, and on players' phones beside Close. In a very low laptop window only its icon shows.

### Feedback

- **The way in** is on every screen, in the top right corner or among the page links, and always called "Feedback". Quiet: a text button, or the speech bubble icon button where space is short. It never floats over the game.
- **The page** has one text field and one button. If sending fails, the text stays and the message says what to do.
- **"How was the game?"** comes up by itself once per game, after at least three songs: on phones 3 seconds after the winners (on the host's screen 8), because people put their phones away while the room is still cheering, 12 seconds after the last reveal in a game without points, or on the start screen for someone who left without an answer. Somebody who put the phone away gets it half a second after looking again. It waits while a card to share is open. On phones it is a light purple sheet from the bottom. On the host's laptop it lies on the join card, just as wide, so it never covers the winners or a button.
- **Three steps, one at a time.** Three equal faces (drawn lines, never emoji), saved with the first tap. Then one question that fits the answer, with things to tap and a field for own words. Someone who loved it picks the one question that was the most fun, out of those that came up in their game. Every other answer names one thing we can change ("Too much waiting"), never something as wide as "The songs", and the field then asks for the detail ("When did you wait?"). Then a host sees "Got it, thank you!", with "Share your card" if they haven't seen it, and a guest the two cards below. The X on a question closes it for a host and leads a guest to those cards. A closed question isn't asked again.
- **Every round ends with two cards on the guests' phones** (the owner, 2026-12-30). In English: "Would you play again?", with a line about saving the link for next time, and then "Get free access", about hosting a game before 31 January to get it. Both have "Copy link" as the main button. The link is the start page, because guests came in with a pin or QR and may not have it. They come once per round, also after one or two songs and when "How was the game?" isn't asked. A small "Got it, thank you!" stands above the first for those who wrote, and "Share your card" is on the last if they haven't seen it. Hosts don't get them, because they already have the link. "Get free access" goes away with the beta, and isn't shown to someone who has hosted. "Would you play again?" stays.
- **It never takes words away.** A new round or a closed Bucket leaves the sheet open for someone who is answering.

### Messages

Cream box with ink text, 15px and 600. Says what happened and what to do next, near the thing it is about.

### Progress

Three bars on top, 6px high: done in orange (#ff6a4d), the rest in lift. Only for the guest's three steps.

### Motion

| What | How |
|---|---|
| Standard easing | `cubic-bezier(.16,1,.3,1)`: fast start, soft landing |
| Card flips | 520ms in one movement, 40% to the edge and 60% back, equally fast on both sides of the edge, perspective 1100px |
| Face on the cover | as the flip lands, the small record is put on the cover in 520ms, from 1.45 times its size, 130ms apart if there are more. The photo on it is still spinning and slows down until it is upright, 1150ms in all. The light on the vinyl stays still |
| New song | old card slides out left in 150ms, new one in from the right in 320ms, tilted 9 degrees on the way |
| Question to its place | 480ms. Its two lines shrink together; if they end up on one line, the second goes under its place first and then up, so they never cross. The record follows after 180 to 300ms, from 88% of its size |
| Record | one round in 2.4s, only while music plays |
| Song into the bucket | 520ms in a curve from its row, up first and then down, 230ms to sink in, and the bucket gives for 260ms |
| Added song | tossed from the seat to the pile in 550ms, 90ms apart, at most 8 at once |
| New headline before the game | 400ms, up by a third of a line |
| The winners | number 300ms, cover 560ms, face 680ms (800ms for the winner) with the photo spinning to a stop in 1700ms, steps 700ms and 140ms apart, flying cards up to 3.8s |
| New card to share | old one out in 170ms, new one in within 380ms |
| Button | 120ms |
| "Party" on the start screen | "Bopp" stands there alone for 550ms. Then a pen writes "Party" in 1.6s, stroke by stroke, and crosses the t last. It waits until the page runs calmly, at most 1.5s, and a slow frame makes the pen wait, never skip. Once per visit, not again after coming back to the screen |
| Onboarding note | thrown in from the side in 500ms, lands tilted 1.5 degrees |

Motion copies real cards and records. Nothing bounces, pulses or fades in on scroll. With `prefers-reduced-motion`, everything stands still and still works.

## Two languages

**Icelandic is the default for everyone, everywhere, and English is one tap away** (the owner, 2027-01-02). That goes for every text: screens, notes, errors, labels for screen readers, the "beta" cards, the Privacy page and the picture of a shared link. In English stay only the name, song titles, artists and albums, "QR", "Feedback", and Apple's badge and credit lines, which have to be word for word.

- **The button** says "English" in the Icelandic game and "Íslenska" in the English one: always the language you get, in that language, never a flag. It is on the start screen, in the invitation, in both menus, on top of "Leikreglur" and on the "beta" cards.
- **It remembers.** A choice stays on the device. Choosing in the middle of a game loses nothing: the host comes back to the game, and a song nobody has seen the answer to goes back in.
- **Phones in one game can differ.** Each reads its own language. A guest who never chose follows a host who plays in English, so friends from abroad don't land in Icelandic.
- **In the code:** `tr(icelandic, english)` holds both texts side by side. The page is written in Icelandic, `PAGE` has the English for its short texts and a `<template data-en>` for the long pages. Where the game fills something in, use `TX`, as in tr(TX`${n} lög`,TX`${n} songs`), and write the whole sentence in one piece: no `+`, or it can't be edited. Never add or change one language alone. Text that the host's device writes for other phones goes out in both (`inBoth`).
- **The owner edits the texts** in the admin, under "Edit the texts" (`admin/texts/`). What they publish wins over the text in the code. Before you judge or rewrite a text, look at what is live, not only at the code.
- **Icelandic is longer.** Look at every new text in both languages at 320 and 390 px.
- **Decades** are written 1990-99, or 90s in English. A singular goes with 1, 21 and 31: "21 lag", "11 lög" (`one`).

The quotes in this file are mostly the English ones. The pictures in `design/` from before 2027 are in English too.

| English | Icelandic |
|---|---|
| The music quiz where you pick the songs | Tónlistarleikurinn þar sem þú velur lögin |
| Bucket, game | leikur |
| host, player | gestgjafi, spilari |
| Host a game, Join | Halda leik, Vera með |
| add a song, Added by | velja lag, Valdi |
| pin | pin |
| How it works, Game ideas, Privacy | Leikreglur, Hugmyndir, Persónuvernd |
| Album, Year, Decade | Plata, Ár, Áratugur |
| Bop #2 of 14 | Bopp #2 af 14 |

Icelandic has the same voice: short, spoken, a bit cheeky. Talk to one person as "þú" and to the room as "þið". Use forms that fit every gender ("þau sem", "öll") where it reads naturally.

## Voice

Like a friend explaining the game over the music: short, plain, a bit cheeky. Second person. Contractions.

- **Every text needs a reason.** Before you add a line, say what someone would get wrong without it. If the answer is nothing, or the screen already shows it, leave it out. The owner's rule.
- **Length:** a heading is at most 6 words, a sentence at most about 15.
- **Buttons** say what happens: "Host a game" (on the start screen: it tells people that they set it up and others join), "Play first song", "Add 3 more", "Join without songs".
- **Errors** say what to do: "No songs found. Try the artist and title together." / "Lots of searching right now. Hang on, trying again..."
- **Jokes** go in the calm moments (themes, the first reveal), never in errors or warnings.
- **Real lines to match:** "Steal one from Game ideas, or go completely rogue." / "Didn't know Leo had such good taste!" / "Add the red-flag tracks you love, but that would instantly get you kicked off the aux in public."

**Words**

| Write | Not |
|---|---|
| Bopp Party | Bopp alone, Bop Party, BOPP PARTY, Bopify or Bop Bucket (the old names) |
| Bucket (capital B): the shared pile of songs. While a host creates it: game | room, lobby, playlist, game session |
| add a song to the Bucket | drop (the old word, until 2026-12-30), upload, submit |
| pin | code, game code |
| host, player, friends | admin, users, participants |
| reveal, tap the card | flip, show answer |
| Bop #2 of 14 | Track 2/14, Round 2 |

The code and the statistics still say drop in places (`dropPicks`, `songs_dropped`, `dropped_by`), so numbers from older games stay comparable. Some pictures in `design/` are from before the change and show "Drop", "Dropped by", "Create a Bucket" and "Start the game". The words here win.

**The tagline** is exactly: The music quiz where you pick the songs. In a design it stands **without a full stop at the end**. On the start screen "you" is a little bolder (850 against 650), in the same font, size and color. Everywhere else the line is plain. (Until 2026-12-30: The music party game to uncover your friends' real music taste.)

Never write: "ultimate", "revolutionary", "take your party to the next level", "vibes", exclamation marks in a row, hashtags in the design, emoji.

## The songs of Bopp Party

The songs we choose ourselves are part of the brand: what plays while people wait, and what is suggested before a player has picked anything. Everything else comes from the players.

**One idea: the song that makes somebody shout "oh, this one!"** A party with three generations and one speaker.

- **Party songs from every decade,** the 50s to now, with no decade in the majority. Disco, 80s pop, 90s dance, 2000s pop and rap, today's hits.
- **Songs a whole room knows after five seconds,** and can sing or dance to. The original, never a cover, karaoke or live version.
- **Some Icelandic ones,** because that is where the game comes from: Páll Óskar ("Allt fyrir ástina", "International", "Stanslaust stuð") and Aron Can ("Enginn mórall", "Fullir vasar") first, then Birnir, ClubDub, Herra Hnetusmjör, JóiPé & Króli, Emmsjé Gauti, Daði Freyr, Sálin hans Jóns míns, Skítamórall, GusGus, XXX Rottweiler hundar and friends.
- **Not:** ballads, sad songs, Christmas songs, songs about drugs or violence, anything that needs explaining, and background music without a chorus.

| Where | What |
|---|---|
| The categories while picking | `w` (party songs), `is` (Icelandic ones), `movies`, and `kids` with `disney` for Kids in `vendor/songs.json` |
| Waiting for the game to start | the DJ set, `SET` in `index.html`. The same kind of songs, but only ones between about 122 and 127 beats a minute, so they mix. It has no Icelandic song yet: a new one needs its tempo and first beat measured |

A song belongs in both lists if it fits both. In ads none of them may be used: see [what you may put in a public ad](#what-you-may-put-in-a-public-ad).

## Ads and Graphics

An ad is one loud card in a dim room, plus one line. Same colors, font, card and voice as the game.

### Build it like this

1. **Pick one idea** from the angles below. One ad, one idea.
2. **Start from `design/kit.html`.** It draws the wall, the front, the back, the record and the text, in all sizes. Open it in a browser with `?size=4x5`, `9x16`, `1x1` or `og`. The comment on top of the file lists the other settings (hero, kind, headline, line) and how to turn it into a picture. If you use another tool, copy its proportions.
3. **Background:** room color with the wall of drawn tiles under 75% room color.
4. **Hero:** one card front, or the fan. In 4:5 and 1:1 it takes about half of the height. In 9:16 it is as big as the safe area allows, so keep the headline to two lines.
5. **Headline:** display type in cream, at most 7 words, font size 8 to 10% of the picture's width (6% in the wide format).
6. **Below or beside it:** the name "Bopp Party" and one short line, font size at least 3% of the picture's width (2.5% in the wide format). Nothing else. What is printed on the card may be smaller, because the card is a picture; if a message depends on it (who added it, a funny song), use a single back instead of the fan. No fake button drawn into the picture: the ad platform adds a real one.

### Angles that fit the game

| Angle | Headline examples | Hero |
|---|---|---|
| Who added it | "Who added this?" | green card, "Guess who added it" |
| Guilty secrets | "Your friends have terrible taste" | the fan, with a silly made-up song on the back |
| Rivalry | "You don't know your friends' music" | green card |
| Simple | "Everyone adds songs. Everyone guesses." | the fan |
| Themes | "Add the song you'd deny liking" | pink card |

These lines are drafts, not approved slogans. The only approved line is the tagline.

### What you may put in a public ad

| Allowed | Not allowed |
|---|---|
| Cards, record, wall tiles and icon, drawn as DESIGN.md says | Real album covers |
| Made-up songs, artists and albums (the list in DESIGN.md) | Song clips, or any music without a license for ads |
| Music with a license that covers ads | Names, photos or lookalikes of real artists |
| Photos the owner supplies, with a yes from everyone in them | Photos of players from a game, or anything from a real Bucket |
| Stock photos with a model release that covers ads | The singing group on the start screen, until its release has been checked with the photographer |
| First names from the list in DESIGN.md | Logos of Spotify, Apple, Kahoot or others, or hints that they are partners. The Apple Music badge belongs in the game, not in ads |

`bopp-party-is.jpg` is the picture shown when the link is shared, in Icelandic. `bopp-party-share.jpg` is the English one. Shares from before 2027 point to `bopify-share.jpg`, so those files stay, and older ones to `bopbucket-share.jpg` and `bopbucket-preview.png` at the old address. Copies are in the repository hakonjan/hakonjan.github.io. It contains that photo and a real song, so don't use it as an ad. Apps remember pictures by their address: if the picture changes, give the file a new name and update `og:image` in `index.html`.

**Made-up content to use:**

| Song | Artist | Album | Year | Added by |
|---|---|---|---|---|
| Glitter on the Bus | The Late Taxis | Night Shift | 1984 | Leo |
| Two Left Shoes | Mona Vale | Kitchen Disco | 1999 | Anna |
| Window Seat | Paper Tigers | Long Way Round | 2011 | Sam |

Where the card needs a face, use the person symbol from the kit: soft on lift.

**True claims:** free, no app to install, no account, no ads in the game, works in the phone's browser, one device plays the music and everyone else joins with a QR or a pin. **Never claim:** full songs (clips are 30 seconds), automatic scoring (it is a beta), number of players, reviews, awards, or anything else that PRODUCT.md or the brand book doesn't say.

### Sizes for Meta (Facebook and Instagram)

Checked December 2026 in guides that quote Meta's own. Check again before a campaign.

| Where | Size | Text next to the ad |
|---|---|---|
| Feed | 1440 x 1800 (4:5) | main text up to 125 characters, headline up to 27 |
| Stories and Reels | 1440 x 2560 (9:16) | main text up to 125 in Stories, 44 in Reels; headline up to 27 is safe everywhere |
| Carousel | 1080 x 1080 (1:1) or larger | main text up to 80, headline up to 20 |
| Link preview | 1200 x 630 | none |

- **9:16 safe area:** keep all text, faces and the important part of the card out of the top 14%, the bottom 35% and 6% on each side. On 1440 x 2560 that leaves x 87 to 1353 and y 359 to 1664. The wall fills the rest.
- **Meta rejects** ads that say or imply something personal about the reader (age, religion, sexuality, health, money, name). Talk about the game and "your friends", not about who the reader is.
- **Video:** show in this order: a card with the question, the countdown, the flip, the name of who added it. The first second must already show the card. It must work without sound. 6 to 15 seconds.
- **Button:** suggest the one closest to "play" in Meta's own list, otherwise "Learn more". It leads to https://hakonjan.github.io/bopify/.
- **Deliver** PNG or JPG in 4:5 and 9:16, two or three different ideas rather than one idea in different colors, and the main text and headline as plain text beside each one.
- **Agents make drafts.** Publishing an ad or spending money needs the owner's yes.

### Other graphics

- **Icon:** `icon.svg`, a round purple record without a square. Never tilt, recolor or outline it.
- **"Party" in brush lettering** belongs to the name on the start screen. Picture: [design/bopp-party.png](design/bopp-party.png). It may stand once in an ad. Everywhere else the whole name is in Archivo.
  - **"Party" is brush lettering**, orange (card-waiting) with an ink edge, tilted 9 degrees to the left, as if somebody wrote it across the finished sign. The owner asked for fancy calligraphy, a little messy, in place of the small card it was before.
  - **It overlaps on purpose:** the P touches the last p of "Bopp", and the word runs over the top edge of the purple box, on a laptop also over the right one. It never covers the tagline, a button, or so much of "Bopp" that the name is hard to read.
  - **The ink edge has to stay.** Orange alone is too weak on the purple box and gets lost on the covers.
  - **It is an SVG in `index.html`** (`.party`; while it is being written, a small canvas stands in its place), drawn after the free font Mr Dafoe (SIL Open Font License). In an ad, copy that SVG. Don't type the word in a script font. "Bopp" itself stays straight and in Archivo.
- **There is no separate logo.** The name is written "Bopp Party" in display type, on one line, always with both words (the owner's name for the game since 2027-01-02). Never make it look like Spotify's: no green name, no sound waves in a circle.
- **Slides, posters, emails:** room background or a cream page, one card color per page with its meaning kept, Archivo.

## Do's and Don'ts

### Do:

- **Do** start every design with the question: what is the one loud thing here?
- **Do** use the hex values above exactly.
- **Do** keep the words on the card matching its color.
- **Do** keep text at 4.5:1 contrast or better. Ink on any card color, and cream or soft on room or lift, all pass.
- **Do** test at 390 x 844 and 1440 x 900, with a long song name (such as "Supercalifragilisticexpialidocious") and an empty state.
- **Do** say which real devices you did not test on.

### Don't:

- **Don't** add gradients, glass, neon, glow, outlines around cards, or hard offset shadows.
- **Don't** add a second font, thin type, or all capitals.
- **Don't** put cream or white text on a card color.
- **Don't** put two main buttons on a screen, or a new screen where a sentence would do. The one exception, chosen by the owner, is the end of a game on the host's screen: Share and a new round.
- **Don't** add themes to choose from, or a tutorial before the start screen. They were considered and left out on purpose.
- **Don't** stop a guest with more than the invite and the one note. They join in the middle of a party.
- **Don't** use emoji, mascots, confetti, music notes, headphones, microphones or disco balls as decoration. The record is the only music symbol.
- **Don't** redesign the look unless the owner asks for exactly that.

## Final check

Answer each with yes before you deliver. If one is no, fix it first.

1. Is there exactly one loud thing, and do you see it first at thumbnail size?
2. Does each card's color match its question?
3. Is all text on color, cream and panel ink, and all text on the room cream or soft?
4. Is everything in Archivo, with headings heavy and wide?
5. Are the words from the word table, in sentence case, with no emoji, and the tagline without a full stop?
6. Game screen: Apple's badge on every back, unedited and still, nowhere else, and no link to the song on a front, one main button, 44px touch targets, visible focus, still usable with reduced motion, no sideways scrolling on a phone?
7. Game: is every text there in Icelandic and in English, and does it fit in both?
8. Ad: no real covers, songs, artists, players or logos, only true claims, and the text inside the safe area?
9. Did you look at the finished picture yourself, not only at the code?
10. Game: did you go through every flow it can touch, from making a Bucket to the end, as host and as player, and once in a Bucket without points, because old ones still have to work? On a phone (390 x 844, 360 x 640 and held sideways), a laptop window (1366 x 650 and 1440 x 900), full screen (1920 x 1080) and a TV (2560 x 1440), with all five questions and long names, and nothing cut off or covered?
