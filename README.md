# Portafolio — Kio Editor Pro (Brayan Urbina)

Web de portafolio estática (HTML, CSS y JS puros), ligera, responsiva y lista para publicar gratis en **GitHub Pages** o **Render**.

## 1. Dónde pegar tus links de YouTube (y LinkedIn)

Abre el archivo **`app.js`**:

1. **LinkedIn (línea 7):** reemplaza `LINKEDIN_URL` por el enlace real de tu perfil:
   ```js
   const LINKEDIN_URL = "https://www.linkedin.com/in/tu-perfil";
   ```

2. **Videos de YouTube en modo Oculto (desde la línea 14):** en la lista `VIDEOS_PORTAFOLIO`, reemplaza cada `"PEGA_AQUI_ID_YOUTUBE_X"` por el **ID de YouTube** (los 11 caracteres) o directamente por el **link completo** (`youtu.be/...`, `youtube.com/watch?v=...` o `youtube.com/shorts/...`):
   ```js
   {
     slot: "VIDEO #01",
     youtubeId: "dQw4w9WgXcQ", // <-- Pega solo el ID o el link completo
     categoria: "shorts-reels",
     categoriaLabel: "Shorts & Reels",
     formato: "9:16 SHORT",
     titulo: "Short Viral — Ritmo y Retención Bilingüe",
     resultado: "+4M vistas — Edición bilingüe para creador de +1M subs",
   }
   ```
   > **Nota:** Para que un video en modo **Oculto (Unlisted)** se reproduzca aquí, asegúrate en YouTube Studio de tener activada la opción **"Permitir inserción"**.

   También puedes editar el `titulo`, `resultado` y `formato` de cada tarjeta en ese mismo bloque.

## 2. Cómo subirlo gratis a GitHub Pages

1. Crea un repositorio público nuevo en GitHub (por ejemplo `portfolio-kio`).
2. Sube los archivos y la carpeta `assets/` que están **dentro** de esta carpeta (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `.nojekyll`, `README.md` y `assets/`):
   - **Opción rápida (desde la web):** en tu repo haz clic en **Add file → Upload files**, arrastra los archivos y pulsa **Commit changes**.
   - **Opción terminal (Git):**
     ```bash
     cd portfolio_kio
     git init
     git add .
     git commit -m "Portafolio inicial Kio Editor Pro"
     git branch -M main
     git remote add origin https://github.com/TU-USUARIO/portfolio-kio.git
     git push -u origin main
     ```
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment → Source**, elige **Deploy from a branch**.
5. Selecciona la rama **`main`** y la carpeta **`/ (root)`**, y haz clic en **Save**.
6. En 1–2 minutos tu web quedará en línea en `https://TU-USUARIO.github.io/portfolio-kio/`.

## 3. Alternativa gratis en Render (Static Site)

1. Conecta el mismo repositorio en [render.com](https://render.com) → **New + → Static Site**.
2. Deja **Build Command** vacío y pon **Publish Directory** en `.` (o `portfolio_kio` si subiste la carpeta completa).
3. Haz clic en **Create Static Site**.
