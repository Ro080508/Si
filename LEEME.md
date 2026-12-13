# Declaración para Antonio 💕

## Qué debe haber en la carpeta

```
index.html
style.css
script.js
foto1.jpg   <- selfie en el carro (caras graciosas)
foto2.jpg   <- selfie en el ascensor
foto3.jpg   <- selfie de espejo
foto4.jpg   <- selfie acostados
cancion.mp3 <- la canción (Cuando nadie ve - Morat)
```

## Pasos en Visual Studio Code

1. Copia tus 4 fotos a esta carpeta y renómbralas como `foto1.jpg`, `foto2.jpg`, `foto3.jpg` y `foto4.jpg`.
   Si tus fotos son `.jpeg` o `.png`, cambia la extensión en `script.js` (arriba, en `CONFIG.fotos`) y en `index.html`.
2. Pon la canción en la misma carpeta con el nombre `cancion.mp3`.
3. En VS Code: `Archivo > Abrir carpeta` y elige esta carpeta.
4. Instala la extensión **Live Server** (Ritwick Dey), haz clic derecho en `index.html` y elige **Open with Live Server**.

## Personalizar

Todo lo editable está al inicio de `script.js`, dentro de `CONFIG`:

- `mensaje`: el texto romántico que aparece escribiéndose.
- `textoFinal`: el texto después de que diga que sí.
- `leyenda` de cada foto.
- `fechaInicio`: pon la fecha en que se conocieron (ejemplo `"2026-03-14"`) para mostrar el contador de días.

## Para que él pueda verla en su celular

Súbela gratis a Netlify Drop (https://app.netlify.com/drop): arrastras la carpeta y te da un enlace para enviarle.
