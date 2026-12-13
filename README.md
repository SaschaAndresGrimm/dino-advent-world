# Dino Advent

![Title screen: two children riding their T-Rex, with Chili the rabbit](docs/screenshots/title.png)

**A Christmas advent-calendar game for two children playing together.** One steers a T-Rex that they name themselves at the start, the other sits in front and roars, and Chili the rabbit hops along. Together they save dinosaurs, one door a day from **1 to 24 December**. Playing alone works too.

The game is available in **English and German**. It picks the language of the device; the button at the top left of the title screen switches.

## ▶ Play

**<https://saschaandresgrimm.github.io/dino-advent-world/>**

Open the link in any modern browser (tablet, phone or computer). There is nothing to install or sign up for.

## How it works

- **24 doors, one per day.** Door N opens on December N. Before 1 December the calendar shows a countdown. Missed days stay playable, so nobody falls behind.
- **Each door is a short level** (about 2 minutes): run, jump and roar through the jungle, beach, canyon, deep sea, ice age, mountains, a volcano and finally a Christmas night.
- **Every door hides a gift:** a hat, a new colour for your T-Rex or a fire colour, plus a new card for the Dino Book.
- **New skills as you go:** double jump, dash (day 4), duck (7), swim (10), ground pound (13), glide (16) and fire breath (19).
- **Four boss fights** on days 6, 12, 18 and 24. The last door holds the Claw King, the golden egg and the Christmas ending.
- Professor Fossil's shop, a collectible Dino Book, riddles (also as a stand-alone quiz), an endless run and a daily run keep it fun after the story is done.

| | |
|---|---|
| ![The advent calendar with 24 doors](docs/screenshots/calendar.png) | ![Running through the jungle](docs/screenshots/jungle.png) |
| **The calendar:** a new door opens every day | **Jungle:** jump, roar and collect amber |
| ![Swimming underwater](docs/screenshots/underwater.png) | ![Boss fight against the Crab King](docs/screenshots/boss.png) |
| **Underwater:** days 10 to 12 | **Boss fights:** each one has several phases |
| ![The Fossil Shop](docs/screenshots/shop.png) | ![The Dino Book sticker album](docs/screenshots/dino-book.png) |
| **The Fossil Shop:** hats, jackets, hair colours and more | **Dino Book:** 24 cards with real dino facts |

## Controls

| Action | Touch | Keyboard | From day |
|---|---|---|---|
| Jump (tap twice to double jump) | tap the screen | Space, ↑ or W | 1 |
| Roar: scares enemies, smashes boulders | **ROAR!** | R, X or → | 1 |
| Dash through walls, waves and enemies | **DASH** | F, Shift or ← | 4 |
| Duck under low branches and flyers | **DUCK** | ↓ or S | 7 |
| Swim up (tap) or down | tap / **DIVE** | Space / ↓ | 10 |
| Ground pound (in the air) | **STOMP** | ↓ or S | 13 |
| Glide (hold in the air) | hold | hold Space | 16 |
| Fire breath (after a fire chili) | **FIRE!** | R | 19 |
| Pause | ⏸ | Esc | |

## Install it on a tablet

Playing in the browser works fine, but installing gives a full-screen app that also works **offline**.

- **iPad / iPhone:** open the link in Safari → Share → **Add to Home Screen**.
- **Android:** open the link in Chrome → ⋮ → **Install app**.
- **Computer (Chrome, Edge):** click the install icon in the address bar.

Turn the device to landscape. Progress is saved on the device.

## Good to know (parents)

- **Progress is saved in the browser on that device.** Clearing the site data or switching browsers starts a new save. There are no accounts and no network traffic: nothing leaves the device, and names stay local.
- **Try other days:** press and hold the title "Advent Calendar" on the calendar for 1.5 seconds to open parent mode. There you can set the day, open all doors, clear the high-score list or delete everything and start from scratch (two taps). On a local server, adding `?day=12` to the address pretends it is 12 December without touching the save (it is ignored on the published site).
- **Calm mode** in the settings turns off screen shake and red flashes.
- **Updates:** the game updates itself when you open it with an internet connection (sometimes only from the next start).

## For developers and maintainers

| Document | For |
|---|---|
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | Run, test and change the game |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How the code in `js/` is organised |
| [docs/MAINTENANCE.md](docs/MAINTENANCE.md) | Releases, deployment, yearly rollover, dependencies |
| [CLAUDE.md](CLAUDE.md) | Project rules for AI coding agents |

Quick start: `npm install && npx playwright install chromium && npm run serve`, then open <http://localhost:8765>.

## Credits

Licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE): free for noncommercial use only. Plain HTML, Canvas 2D and synthesised sound: no build step, no external assets, no tracking.
