# Pelliconi Tigers ⚾

Team site for the Pelliconi Tigers ("Los Tiger" on the league site) in the City of Orlando **Fri Modified League** at Lee Rd.: schedule and results, standings, season stats, roster and player pages.

Plain HTML/JS with no build step. Open `index.html` through any static server, or push to `main` and GitHub Pages deploys it.

Official league schedule and standings: https://teamsideline.com/sites/orlando/schedule/734165/Fri-Modified-League

## Weekly update (all in `data.js`)

1. **GAMES**: set `score: { us, them }` for each game played (add `forfeit: true` for forfeits, scored 7–0). Add new games.
2. **OTHER_RESULTS**: other teams' scores from the league site, so standings stay accurate.
3. **Stats**: pick one way and stick with it:
   - **SEASON_TOTALS**: paste the updated season totals from the spreadsheet (Lee Rd. tab), or
   - **BOX**: add a block per game id with each player's batting line (and pitching if tracked). These get added on top of SEASON_TOTALS, so don't count a game in both.
4. **ROSTER**: add any new players (`id` is a short name with no spaces).

Season totals, AVG/OBP/SLG/OPS, leaders, standings and streaks are all calculated automatically.

Logo and roster graphic live in `assets/`. Colors are at the top of `style.css`.
