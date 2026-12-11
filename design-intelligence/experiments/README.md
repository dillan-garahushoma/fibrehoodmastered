# Isolated component experiments

This folder contains a Vite renderer for exact source components and a dependency-free pattern preview. Both are research specimens, not production UI.

## Dependency-free pattern preview

The standalone page contains five hand-built adaptations: an abstract marker field, native video dialog, sequential list, ripple action and progressive blur. The marker field is explicitly not geographic. These adaptations do not validate the acquired React source.

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/standalone.html`.

## Exact React source renderer

The Vite/React scaffold in `src/` imports unmodified copies from `../component-library/magicui/`. Its isolated dependency install was attempted but stalled without fetching packages in this environment. It remains unrendered and no source component is marked as locally validated. Once package access is available, run `npm install` then `npm run dev` from this directory.

Hero Video Dialog uses `about:blank` in the React renderer to avoid a third-party media request; this does not validate playback. The local `cn` helper uses `clsx` and `tailwind-merge`; the Vite setup uses Tailwind CSS v4.
