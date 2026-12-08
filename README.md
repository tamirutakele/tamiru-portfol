# Tamiru Takele 3D Portfolio
```
npm install
cp .env.example .env   # add your Web3Forms key so the contact form emails you
npm run dev            # http://localhost:5173
npm run build
```
- Photo: `public/images/profile.png` (placeholder shows until added)
- CV: `public/cv/Tamiru-Takele-CV.pdf`
- GitHub / LinkedIn / email / project links: `src/data/index.js` (empty = disabled button, no fake links)
- 3D is built procedurally (no GLB needed). To use your own model, drop it in `public/models/` and load it with drei's `useGLTF`.
