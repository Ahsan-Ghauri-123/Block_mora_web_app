# Production build verification

Date: 4 December 2026.

Command:

```powershell
cd "C:\Users\GamaZone\Desktop\blockmora-web"
npm run build
```

Result: success. Next.js 16.5.0 compiled, type-checked, and prerendered every route as static content.

| Route | Result |
| --- | --- |
| `/` | Static |
| `/privacy-policy` | Static |
| `/terms-and-conditions` | Static |
| `/support` | Static |
| `/robots.txt` | Static |
| `/sitemap.xml` | Static |
| `/icon.png` | Static, generated from the BlockMora icon |
| `/_not-found` | Static |

Output directory: `out/`.

`npm run lint` completed with no errors after internal links were switched to `next/link`.

## Browser check

Local server: http://localhost:3000

Checked on a desktop-width view and a 390×844 mobile viewport:

- Home shows the real light-theme Android capture, the 120-level copy, and no store download buttons.
- Privacy, terms, and support open and are readable.
- Footer links are present.
- The mobile Menu control opens Home, Privacy, Terms, and Support.
- The icon and gameplay image load.
- No account-deletion route was added, because the game has no accounts.

The dev-only Next.js toolbar appears on `npm run dev`. It is not part of the static `out/` site.
