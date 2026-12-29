# AI With Samyak: Full-Screen 3D 45s Python Interview Reel Template

Built on HyperFrames (`../packages/cli/dist/cli.js`) with a full-bleed **1080x1920 Three.js WebGL 3D world** (memory node cubes, curved 3D connector beams, orbiting reference rings, deterministic particle shockwaves, camera choreography) + 7 full-width (`968px`) 3D-tilted glassmorphic motion-graphics scenes. Renders **silent 1080x1920 @ 30fps H.264 MP4** ready for your Hinglish voice-over.

## Structure (7 beats, 45s total)

1. `00-06s` `compositions/hook.html`: Full-screen headline + live mutation pulse (`1 -> 5`) + shockwave.
2. `06-12s` `compositions/example.html`: Real-world Flipkart cart outer boxes pointing to one shared memory box (`0x7A4F`).
3. `12-20s` `compositions/concept.html`: Full-width comparison (`Shallow - Shared` vs `Deep - Recursive copy`) with green scan clone sweep.
4. `20-25s` `compositions/predict.html`: Syntax-highlighted Python editor (`36px`) + 5-to-1 SVG countdown ring + `A` / `B` choices.
5. `25-36s` `compositions/reveal.html`: Checkmark answer reveal + `1 -> 5` vs `1` memory cards + `SAMPLE OUTPUT` terminal.
6. `36-41s` `compositions/answer.html`: Bold one-line interview definition cards held still for saves/screenshots.
7. `41-45s` `compositions/outro.html`: Branded end card (`AI With Samyak`, `@aiwithsamyak`, `Save for revision`, `Powered by TheFutureMinds.ai`).

Root `index.html` owns the deterministic Three.js 3D scene (`assets/three.min.js` v0.147.0), progress bar, impact flashes, and synced Hinglish VO cue strip. Both `gsap.min.js` and `three.min.js` are bundled locally so renders work 100% offline.

## Make a new reel in 2-3 minutes

```powershell
Set-Location "C:\Users\Sammy\.gemini\antigravity\scratch\aiwithsamyak-reels"
$env:PUPPETEER_EXECUTABLE_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$env:HYPERFRAMES_CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"

# 1. Clone the template
node new-reel.mjs list-vs-tuple

# 2. Edit list-vs-tuple/index.html (VO cue strip, title, 3D colors/timings)
#    and swap text/code inside list-vs-tuple/compositions/*.html.

# 3. Validate and snapshot keyframes
node ..\hyperframes\packages\cli\dist\cli.js lint .\list-vs-tuple
node ..\hyperframes\packages\cli\dist\cli.js snapshot .\list-vs-tuple --at 0.5,2.2,9.5,17,22.5,27.3,32,38.5,43

# 4. Render silent 1080x1920 30fps MP4
node ..\hyperframes\packages\cli\dist\cli.js render .\list-vs-tuple --output .\list-vs-tuple\output.mp4 --fps 30 --workers 1
```
