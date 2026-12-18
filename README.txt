STOP MESSAGE GENERATOR v1.1
Installable offline-capable Progressive Web App (PWA)

INSTALL ON AN IPHONE
1. Host the contents of this folder (index.html, manifest.webmanifest,
   sw.js, three PNG icons and .nojekyll) on an approved HTTPS static host.
   Keep all files together at the same URL path; the zip itself is not
   an app and cannot be installed directly.
2. Open the published HTTPS address in Safari, while online.
3. Tap Share > Add to Home Screen. Enable "Open as Web App" if shown.
   Tap Add. Launch the Stop Message icon on the Home Screen.
4. Open it once online and let the app shell finish loading, then test
   in airplane mode. Google Maps directions still need connectivity
   (or any offline maps separately configured in Google Maps).

OPTIONAL: GITHUB PAGES FOR NON-SENSITIVE PERSONAL TESTING
Only publish the app source if its information and your organization's
rules permit public hosting; GitHub Pages normally makes the site public.
Never put incident notes, personal records, internal documents or live
operational information in a public repository. For operational use,
use an approved device and approved private HTTPS hosting instead.
- Create a repository (e.g. stop-message).
- Upload the extracted files, not the ZIP, into the repository root.
- Settings > Pages > Build and deployment > Deploy from a branch.
- Choose main and / (root), Save.
- Use the published HTTPS link in Safari.
- To update, replace the website files together at the same URL.
  Do not change the URL if you want to retain the local draft.

LOCAL DATA AND SAFETY
"Remember draft on this device" is on by default. It stores one current
draft, including raw notes, structured fields, manual edits, review state,
notepad and phonetic input, in the browser's localStorage. Use the same
installed app/browser to recover it; storage is not synced or encrypted
by this app. Clearing site data, reinstalling, changing the origin
(URL scheme, domain or port), storage restrictions, or iOS storage cleanup
can remove or make drafts unavailable. Test restoration on the actual
device. Safari and an installed Home Screen app can use different storage.

New incident clears the incident and location, preserving the callsign
and independent notepad. Clear the notepad separately. Turn off Remember
draft to delete the saved copy and prevent further automatic saving.
When local storage is unavailable, a warning appears.

The static cache only holds app files. Normal extraction is offline;
the optional local Ollama feature requires separate setup and may not
work in a hosted browser. Clicking a Google Maps link opens an external
service with the destination address. Neither the app nor Maps verifies
an incident location or guarantees suitable emergency-vehicle routing.
Use only authorized procedures and approved navigation systems.

This is an unofficial workflow aid, not an official SCDF system.
