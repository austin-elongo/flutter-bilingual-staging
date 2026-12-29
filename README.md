# Flutter bilingual staging API

Run `npm start` with Node.js 22 or newer. The server uses PORT or defaults to 3000.
Check GET /health after deploying. These fixtures are synthetic and need no credentials.

```sh
base=http://localhost:3000
curl -fsS "$base/v1/demo/messages?locale=en"
curl -fsS "$base/v1/demo/messages?locale=ar"
curl -fsS "$base/v1/demo/messages?locale=ar&scenario=missing_translation"
```

Use your usual ARB files for UI labels. Fetch the dynamic title using the active Flutter
locale. Verify English/LTR, Arabic/RTL, and Arabic UI with an English fallback title.
In fallback, direction remains rtl for the screen, while contentDirection is ltr for
the returned title. Check resolvedLocale and fallbackUsed to verify the selected content.
Unsupported locale or scenario returns HTTP 400.
