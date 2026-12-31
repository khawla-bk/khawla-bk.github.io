# Khawla Ben Kadida

My personal site: a career told through burning Gustave Doré engravings, a notebook in mirror writing, a live star map, chess, a labyrinth with something in it, and a pact to sign.

Plain HTML, CSS and JavaScript. No framework, no build step, no server, no tracking. Progress is kept in the visitor's own browser.

## Run it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

The `?v=` after each script and stylesheet makes browsers fetch old and new files together, never a mix. Change it in `index.html` and `resume.html` before publishing.

## Where things are

| File | What it does |
|---|---|
| `journey.js` | The opening journey: a WebGL2 shader that lights and burns the engravings |
| `descent.js` | The walk through the gate: an engraving cut into layers with real depth |
| `crossing.js` | The river crossing with Charon: moving engraved water, rings, reflections and a castle that comes closer |
| `menu.js` | The parchment menu on smaller screens |
| `halo.js` | Halo: an old page rebuilt part by part, and the turning rings beside it |
| `storm.js` | WHC Status: a lighthouse whose weather follows the toy console |
| `lab.js` | The laboratory: a WebGL2 shader that lights an 1842 engraving |
| `anatomy.js` | The gate taken apart: its layers, depth, light and fire, with the real code beside it |
| `skills.js` | Skills carved in stone, with gold for each chapter |
| `pulse.js` | The strength of every note in the music, so the lights can follow it |
| `agents.js` | The agent exercise |
| `notebook.js` | Mirror writing and the small Pulse demo |
| `sky.js`, `stars.js`, `myths.js` | The star map and its stories |
| `rules.js`, `chess.js`, `puzzles.js` | Chess rules, opponent, and ten new problems a day |
| `maze.js` | The labyrinth: nine pictures, three candles, three embers, a Minotaur, a brass lock that opens to one word, and a secret room |
| `maze-stone.js` | Its walls: photographed stone given real depth, arches, tablets, bones, moonlight |
| `maze-codes.js` | Its nine codes, no two alike, with the variants that rotate every day |
| `maze-names.js` | The thirteen names that open the lock, one a day, with their five clues |
| `daily.js` | What changes at midnight: codes, name, key and constellations, the same for everybody |
| `pact.js` | The pact: a parchment to fill in, sign, seal in wax and send (through Web3Forms, or by the visitor's own email if that fails), or burn |
| `lastdoor.js` | The three seals, and the hidden last door they guard: an engraving that comes apart into stars, which write a message and then the visitor's name |
| `ending.js` | The way out: the last plate of the Inferno with depth, under the real stars over Tunis |
| `plates/` | Engravings, drawings and stone, stored as image data; `plates/phone/` holds lighter copies for small screens |

## Credits

- Engravings by Gustave Doré and drawings by Leonardo da Vinci: public domain, via Wikimedia Commons, the Internet Archive and the Yale Center for British Art
- The Laboratory, engraved by J. G. Murray after W. Hunt, 1842: Wellcome Collection (CC BY 4.0), cropped and animated
- Gnossiennes No. 1 and No. 3 by Erik Satie, played by La Pianista: public domain
- Gymnopédie No. 1 by Erik Satie, played by Robin Alciatore: public domain, via Wikimedia Commons
- Chess problems: Lichess puzzle database (CC0)
- Bell Rock Lighthouse, drawn by J. M. W. Turner and engraved by W. H. Horsburgh, 1824: public domain, via the Library of Congress
- *Faust*, etched by Rembrandt, about 1652: National Gallery of Art (CC0)
- Charon's coin: silver tetradrachm, Sicily, 4th century BC, Cleveland Museum of Art 1917.980: CC0, via Wikimedia Commons
- Walls of bone: Catacombes de Paris, photograph by Jorge Láscar, CC BY 2.0, via Wikimedia Commons, straightened and toned
- Moly, the herb in the labyrinth: *Allium magicum*, drawn by Sydenham Edwards, Curtis's Botanical Magazine 29, 1809: public domain, via Wikimedia Commons
- Parchment: a blank leaf of the Towneley Lectionary, 16th century: public domain, via the New York Public Library
- Stone textures: Poly Haven (CC0)
- Star catalogue: d3-celestial by Olaf Frohn (BSD 3-Clause)
- three.js (MIT)
- Fonts: SIL Open Font License

## Rights

© 2026 Khawla Ben Kadida. All rights reserved.

You are welcome to read the code and learn from it. Please do not copy, republish or reuse the site, its writing or its code without my written permission. The works listed under Credits belong to their makers or to the public, and keep their own licences.
