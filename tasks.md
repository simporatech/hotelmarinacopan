# Tareas Pendientes — Hotel Marina Copán

Lista de pendientes por confirmar, conseguir o actualizar en el sitio web.

---

## 1. Confirmaciones de Información con el Hotel

- [ ] **Jacuzzi en Suite Luna de Miel (Nupcial):** Preguntar en el hotel si la Suite Luna de Miel cuenta realmente con jacuzzi de relajación.
  - *Estado actual en la web:* Se retiró temporalmente la mención de "Jacuzzi de relajación profunda" de su tarjeta y descripción para evitar información inexacta. Si se confirma que sí tiene, volver a agregarlo en `js/app.js`.
- [ ] **Jacuzzi en Habitaciones Premium Deluxe:** Confirmar con el hotel si las 12 habitaciones **Premium Deluxe** cuentan todas con jacuzzi privado (actualmente aparece en su ficha y etiqueta `Jacuzzi & Balcón`).
- [ ] **Amenidades de otras suites:** Verificar si hay algún otro detalle o beneficio actualizado en **Suite Ejecutiva**, **Suite Familiar** o **Gran Suite Presidencial (Suite 259)**.

---

## 2. Imágenes y Fotografías por Conseguir / Mejorar

> **¿Dónde colocar las fotos nuevas?**
> Deposita las imágenes nuevas en la carpeta [`nuevas-imagenes/`](nuevas-imagenes/) con un nombre descriptivo/etiquetado (por ejemplo: `suite-nupcial-1.jpg`, `piscina-jardines-2.jpg`, etc.). Luego solo avísame para renombrarlas, convertirlas/ubicarlas en la carpeta correcta dentro de `assets/fotografias/` y actualizarlas en la web.

- [ ] **Suite Luna de Miel (Nupcial):** Conseguir las fotos nuevas más bonitas y actualizadas de la habitación, cama, baño y área de jardín privado (las actuales en `assets/fotografias/habitaciones/suite-nupcial/` son antiguas).
- [ ] **Piscina y Jardines:** Buscar o tomar fotos más recientes y luminosas de la piscina, los jardines y el bar cercano para el mosaico principal de Historia y galería.
- [ ] **Áreas Comunes / Gastronomía (opcional):** Revisar si se requieren mejores fotos de:
  - Restaurante Glifos y desayunos buffet
  - Welchez Cafe
  - Jaguar Venado Bar
  - Salones del Centro de Convenciones / Jardín Guacamaya
- [ ] **Otras Habitaciones (opcional):** Revisar si alguna otra categoría (Coloniales, Premium Deluxe, Suite Ejecutiva, Suite Familiar, Gran Suite Presidencial) necesita actualización fotográfica.

---

## 3. Cambios Aplicados Recientemente

- [x] Hero principal: eliminado `"la"` sobrante → *"La Esencia del Mundo Maya y elegancia colonial"* (`index.html`, `js/i18n.js`).
- [x] Sección Historia (párrafo 2): corregida puntuación → *"...techos de teja, vigas de madera y paredes de adobe extra anchas..."* (`index.html`, `js/i18n.js`).
- [x] Mosaico de Historia: cambiado `"Piscina & Patios"` → `"Piscina y Jardines"` (y su equivalente en inglés `"Pool & Gardens"`) (`index.html`, `js/i18n.js`).
- [x] Suite Luna de Miel (Nupcial): actualizado copy a *"Área de jardín privado"* y *"A pasos de la piscina y bar"*, y retirada temporalmente la mención del jacuzzi hasta confirmar (`js/app.js`).
- [x] Creada la carpeta `nuevas-imagenes/` para recibir material fotográfico etiquetado.
