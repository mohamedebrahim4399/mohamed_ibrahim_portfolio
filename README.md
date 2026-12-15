# Mohamed Ibrahim ElSekely

React and TypeScript portfolio built with Vite. The public site is hosted at https://mohamed-ibrahim-portfolio-xi.vercel.app/. Local edits are independent of that deployment.

## Development

Use Node.js 22 or 24. Run `npm ci` and then `npm run dev`. No API keys are required.

Run `npm run build` to check TypeScript and build the static site in `dist/`. Run `npm run preview` to inspect that build. For a portable HTML copy with local fonts, photos and the PDF embedded, run `npm run standalone`. The outputs of that command include `dist/Mohamed_Ibrahim_Portfolio.html`. Use the regular build command for Vercel.

## Editing

- Edit the projects, career timeline, contact links and CV path in `src/projects.ts`.
- The hero, skills and WhatsApp links are in `src/App.tsx`. The first four projects have large cards. The two hero devices link to Andalusia and Otluo.
- Replace the PDF in `public/` when updating the CV. Keep its filename or update the matching path.
- App icons and screenshots in `public/images/` come from the corresponding public Google Play listings. Each icon has suffix 0. The supplied portrait uses an SVG clipping path in `src/Portrait.tsx` to hide the background in both layouts. Update the path when replacing this photo. The original publishers retain rights to their respective app assets.
- The Andalusia case study covers the two previous apps. The retired listing identifiers were `com.andalusia.health` and `6462872140`. The active store links point to the unified app.
- Tmeny uses the Egyptian Google Play listing. The previous Otluo App Store listing ID is `1112583129`.
