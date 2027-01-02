# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Friends aged about 18 to 35, together in one room, in a party mood. One of them hosts on a laptop, TV or phone that plays the music. The others join on their phones. Many have a drink in one hand, are talking, and see the game for the first time.

## Product Purpose

Bopp Party is a free music party game in the browser. Everyone adds songs from their phone to a shared Bucket. The host's device plays 30-second clips in random order, everyone guesses out loud, and the card turns to reveal the song and who added it. It works when people laugh about each other's taste and want another round.

## Positioning

The music quiz where you pick the songs. They come from the people in the room, not from a ready-made deck, so every game is about them.

## Operating Context

1. The host creates a game, names it and chooses how many songs each player adds (1 to 20, 5 to start with), what to guess (everything to start with) and how many years off still counts (0 to 10, 2 to start with). A DJ set plays on the host's device from the start screen until the first song.
2. Friends scan the QR or enter the 6-digit pin, choose a name, a photo if they like, and as many songs as the host asked for.
3. The host presses play. The card's color and words say what to guess: song name, artist, album, decade, year, or who added it.
4. Everyone taps one of four answers on their phone (the year is picked on a roll). When all answers are in, or the time is up, the card turns by itself. The next song starts by itself too, unless the host presses pause.
5. When the Bucket is empty, the host can play all again. Exit deletes the Bucket for everyone.
   In the first game on a device, short notes show the host each step, and every new guest sees the game in three steps before joining. Nobody has to explain anything out loud.
6. Everyone is asked once how the game was. Feedback can be sent from any screen, any time.

The room is dim and loud. A big screen is nice but never needed: the host may have only a phone and a speaker, and then every player follows the whole game on their own phone. A big screen is read from the sofa, a phone at a glance.

## Capabilities and Constraints

- You are either the host or a player. The host has no name or photo and can't add songs, except by letting AI fill a new Bucket. A host who wants to play joins from their own phone. The exception is a host on a phone: they can add a name, photo and songs on that same phone and play too.
- A player's name, photo and songs are fixed once they are in. They can always leave, and their songs leave with them. Whoever left, or was removed by the host, can join again at once.
- While choosing, every player can search, or open a category (party, movies, kids, decades, kinds of music, Icelandic) and gets songs from it, different ones on each phone. Once something is picked there are also songs like it. They come from a list in the game (`vendor/songs.json`), not from AI and not from what anyone did before.
- Everyone adds the same number of songs. They go in one at a time and can't be taken out again, and a player can only enter with exactly that many. The host sees how long that takes, and can shorten the game when starting it: as evenly as possible, and the songs each player added last stay out.
- Friends can still come after the start. They ask to join, and the host lets them in with a longer game, with the same length, or not at all.
- Every new game has points, marked as beta. Everyone guesses on their own phone and gets points for every right answer, more for a fast one, also on their own songs. The game checks and counts, and at the end the host reveals the three best one by one, each with a song they added. Other ways to count (Bingo, Streak, Halve it) are in the code but put aside since 2 January 2027, so don't claim them. It ends with a card to share, with the result. A game without points can no longer be created. The code for it is still there, and old ones keep working.
- The host can give a Bucket a theme: songs from a category (movies, kids, rock and so on), songs from certain years, or songs by one artist. Phones only let players pick songs that fit. Nothing enforces the ideas under Game ideas.
- Songs, clips and covers come only from Apple's search. Clips are 30 seconds. There are no full songs, but the back of each card links to the song on Apple Music. Apple is not a partner and has not approved the game: never suggest it.
- No accounts for players, no installation, no cookies, no ads. The game counts how it is used, as described on its Privacy page. Don't call it anonymous or untracked. During the beta, hosts can leave their name, email and phone to get the game free later. After their first game they get the owner's questions. Players are told about it after a game. That is a choice, never needed to play. The offer ends on 31 January 2027.
- The game is in Icelandic, and everyone can switch to English with one tap. Phones in the same game can use different languages.
- One file, `index.html`, without a build step or framework. Fonts, two libraries and the list of songs to suggest are in `vendor/`. Pushing to `main` publishes it.

## Brand Commitments

- Name: Bopp Party, always both words (Bop Bucket until 28 December 2026, Bopify until 2 January 2027). The shared pile of songs is still called the Bucket. Tagline: "The music quiz where you pick the songs", with no dot at the end. In Icelandic: "Tónlistarleikurinn þar sem þú velur lögin".
- Words: "Bucket" (but "game" until the host has created it), "add", "pin". Voice: short, casual, playful. See DESIGN.md.
- Address: https://hakonjan.github.io/bopp/ (add `?test` when testing, so the visit isn't counted). The old addresses, /bopbucket/ and /bopify/, forward there from the repository hakonjan/hakonjan.github.io. Never create a repository called bopbucket or bopify again: that would break it.

## Evidence on Hand

There are no reviews, press quotes, player counts or awards to show. Don't invent any.

## Product Principles

1. One clear next step on every screen.
2. Readable at a glance, from across the room on the big screen and with one thumb on the phone.
3. The people are the content. Their faces, names and songs come before our interface.
4. Leave things out. If the party can handle it by shouting, the app doesn't need it.
5. Never spoil the answer. Phones don't get the song before the host reveals it.

## Accessibility & Inclusion

Text contrast of at least 4.5:1, touch targets of at least 44px, visible keyboard focus, `prefers-reduced-motion` respected, and color never the only way to tell what to guess.
