<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# 📱 TraineePocket | جيب المتدرب

A **mobile app built as an installable PWA**. It works on Android and iPhone straight from the browser, with no app store. One pocket for a trainee's day:

| 📅 Today | ⏳ Focus | 📝 Notes |
|---|---|---|
| Sessions with live "now" highlight, one-tap check-in, attendance bar | Pomodoro timer with an animated SVG ring and vibration when done | Quick notes saved on the device |

**▶ Open on your phone:** https://dalyasg.github.io/trainee-pocket/ → *Share → Add to Home Screen*

## Tech
- Web App Manifest plus icons, so it can be installed and opens full-screen
- Service Worker caching, so it **works offline**
- `localStorage` persistence and the Vibration API
- Arabic ⇄ English with RTL; on desktop it is shown inside a phone mock-up

## Project structure
```
index.html      markup
css/style.css   styles (brand palette, RTL/LTR layout)
js/i18n.js      Arabic/English interface switch
js/app.js       application logic
sw.js           service worker (offline)
manifest.json   PWA manifest
```

---
Built by **Dalia Alotibi** · Digital Learning & IT
