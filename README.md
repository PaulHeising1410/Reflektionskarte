# Reflektionskarte

Abendliche Reflexion auf einer kleinen Insel, als App für den Home-Bildschirm.

## Auf GitHub veröffentlichen

1. Neues Repository anlegen, zum Beispiel `Reflektionskarte`.
2. **Add file → Upload files**: alle Dateien aus diesem Ordner direkt in die oberste Ebene laden und mit **Commit changes** bestätigen.
3. **Settings → Pages**: Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`, dann **Save**.
4. Nach kurzer Zeit ist die App erreichbar unter `https://DEIN-NAME.github.io/Reflektionskarte/`.

## Aus einer anderen App verlinken

```html
<a href="https://DEIN-NAME.github.io/Reflektionskarte/">Abendreflexion</a>
```

## Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | Oberfläche und Programm |
| `bilder.js` | alle Bilder der Insel |
| `sw.js` | macht die App offline nutzbar |
| `manifest.webmanifest`, `icon.png` | Name und Symbol auf dem Home-Bildschirm |

Fragen und Ortsnamen stehen in `index.html` in der Liste `const P=[`. Die Kürzel am Zeilenanfang (`'sport'` usw.) nicht ändern, sonst passen alte Einträge nicht mehr. Nach einer Änderung an `bilder.js` in `sw.js` die Nummer bei `CACHE` erhöhen.

## Daten

Einträge liegen nur im Speicher des jeweiligen Geräts und nie in diesem Repository. Sicherungsdateien bitte nicht hierher hochladen.
