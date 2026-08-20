# RosarioStore Dashboard 🏪

Dashboard contable para **RosarioStore** by Vito Cianco.  
PWA instalable en el celular — **sin npm, sin build, sin complicaciones**.

---

## 🚀 Ver la app localmente (en tu PC)

```
node server.cjs
```
Luego abrí **http://localhost:5173** en el navegador.

---

## 📱 Instalar en el celular desde GitHub Pages

### Paso 1 — Crear repo en GitHub
1. Andá a [github.com](https://github.com) → **New repository**
2. Nombre: `rosariostore-dashboard`
3. Marcalo como **Public**
4. Click en **Create repository**

### Paso 2 — Subir el código
En tu terminal, dentro de la carpeta del proyecto:
```bash
git init
git add .
git commit -m "RosarioStore Dashboard v1"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/rosariostore-dashboard.git
git push -u origin main
```

### Paso 3 — Activar GitHub Pages
1. En tu repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **main** → **/ (root)**
4. Click **Save**

### Paso 4 — Instalar en el celular
1. Abrí Chrome en tu Android
2. Entrá a: `https://TU_USUARIO.github.io/rosariostore-dashboard/`
3. Tocá el menú **⋮** → **"Añadir a pantalla de inicio"**
4. ¡Listo! La app aparece como ícono en tu pantalla 🎉

---

## ✨ Funcionalidades

| Pantalla | Función |
|---|---|
| 🏠 **Inicio** | Resumen semanal/mensual, gráficos de ventas y métodos de pago |
| 🛒 **Ventas** | Registrar ventas con producto, precio, cantidad y método de pago |
| 📦 **Compras** | Registrar gastos y actualizar stock automáticamente |
| 📊 **Stock** | Inventario con barras de stock, alertas y margen de ganancia |
| 💰 **Ganancias** | Ingresos, costos, ganancia bruta/neta y reportes por categoría |

---

## 🛠 Stack tecnológico

- **HTML + CSS + JS** puro (sin dependencias ni npm)
- **Chart.js** (desde CDN) para los gráficos
- **LocalStorage** para persistencia offline
- **Service Worker** para funcionar sin internet
- **PWA Manifest** para instalación en Android

---

*Made with ❤️ for RosarioStore by Vito Cianco*
