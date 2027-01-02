# Instructions for AI agents

## Before you design anything

This covers every change people can see: screens, texts, animations, ads, graphics.

1. Read `DESIGN.md` (look, voice, ads, final check) and `PRODUCT.md` (what the game is, which claims are true). Both are binding.
2. Use the skills **impeccable** and **ui-ux-pro-max**, every time. The owner made this a rule. If they aren't in your skill list, get them:

   ```bash
   mkdir -p /tmp/skills && cd /tmp/skills
   git clone --depth 1 https://github.com/pbakaus/impeccable
   git clone --depth 1 https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
   ```

   Then read, and follow as if they were installed:
   - `/tmp/skills/impeccable/.claude/skills/impeccable/SKILL.md`, and before any edit `reference/craft-floor.md` beside it
   - `/tmp/skills/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/SKILL.md`. For graphics and ads its neighbor `banner-design` can help too. Search from the ui-ux-pro-max folder: `python3 scripts/search.py "<topic>" --domain ux`

   Don't commit the skills to this repository.
3. `DESIGN.md` wins over both skills. Don't run ui-ux-pro-max with `--design-system` or `--persist`: it would suggest another look.
4. Look at the result as a picture (screens at 390 x 844 and 1440 x 900, graphics at their final size), then go through "Final check" in `DESIGN.md`.
5. If you change what the game can do, who it is for, or any name, claim or wording, check `BRAND.md` in the same pull request. It is the text of the brand book that consultants get from the admin, so write it for people. The comment on top says how it works.
6. Every text in the game is in Icelandic and English. Write both, and look at both (`DESIGN.md`, Two languages).
7. If you change the look on purpose, update `DESIGN.md` and the pictures in `design/` in the same pull request.

## Good to know

- This repository is public. Keep private notes, keys and names of players out of it.
- `main` is the live site. Test with `?test` in the address.
- `admin/test/` shows the host and several players side by side, in frames. The first script in `index.html` gives each frame a storage, screen and back button of its own. If the game starts using something else that a browser shares between frames, add it there. Its "Fill in" button writes `name`, `photo`, `joined:`, `stay:` and `picks:` the way the game stores them, so change both together.
- The owner changes the game's texts in `admin/texts/`, without an agent. Their versions are in the database table `texts` (`lang`, `was`, `text`) and win over the code. So:
  - Write every text as `tr(icelandic, english)`, with TX`...${x}...` for filled-in parts, never glued together with `+`. Otherwise it can't be edited.
  - `was` is the text in the code, word for word. If you change a text in the code, its row no longer fits and the owner's wording is gone from the game. Look in the table first, and keep their wording. When you move it into the code, the old row does nothing and can stay.
  - A new screen goes into `SCENES` in `admin/texts/world.js`, so the owner can see it there.
- The admin's launch plan (`admin/plan.js`) shows private text from the database, `settings` key `plan`. Change the plan there, never in this repository.
- The database is Supabase, project `bopify`. Its tables, access rules and functions are in `backend/schema.sql`: change both together. The key in the pages is public by design. Never put the secret key here.
