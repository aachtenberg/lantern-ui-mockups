# Lantern UI mock-ups

Static HTML mock-ups for a reworked SRE triage tool UI. Five screens, plain HTML with inline styles and one small script. No build step and no backend.

| Screen | File |
| --- | --- |
| Ask (chat) | `index.html` |
| Change impact | `change-impact.html` |
| Cypher | `cypher.html` |
| Connections | `connections.html` |
| Config | `config.html` |

Open `index.html` in a browser. The sidebar links move between screens.

Two screens have working state:

- **Ask**: click a starter chip or Send to see the in-conversation view with the results side panel. New chat resets it.
- **Change impact**: click Investigate to switch from the scope form to the run view. Edit scope switches back.

## Notes

- All data is placeholder. Text in square brackets marks values the real app would supply. Change numbers, app IDs, hostnames and tool names are made up.
- `app.js` is a small helper that shows and hides sections and binds click handlers. It is not a framework.
- Fonts (Inter, IBM Plex Mono) load from Google Fonts.
