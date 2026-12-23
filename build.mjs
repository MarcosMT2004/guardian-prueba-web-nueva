import { readFileSync, writeFileSync, mkdirSync, cpSync } from "node:fs";
const p = JSON.parse(readFileSync("datos/portada.json", "utf-8")), s = JSON.parse(readFileSync("datos/servicios.json", "utf-8"));
mkdirSync("dist", { recursive: true });
cpSync("fotos", "dist/fotos", { recursive: true }); cpSync("css", "dist/css", { recursive: true });
writeFileSync("dist/index.html", `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${p.titulo}</title><link rel="stylesheet" href="css/estilo.css"></head><body>
<header><a href="#servicios">Servicios</a><a href="tel:${p.telefono.replaceAll(" ", "")}">Llamar</a></header>
<main><section class="hero"><div><h1>${p.titulo}</h1><p>${p.texto}</p><a class="boton" href="tel:${p.telefono.replaceAll(" ", "")}">${p.telefono}</a></div><img src="${p.foto}" alt="El taller por dentro"></section>
<section id="servicios"><h2>Servicios</h2><div class="rejilla">${s.lista.map((x) => `<article><img src="${x.foto}" alt="${x.nombre}"><h3>${x.nombre}</h3><p>${x.precio}</p></article>`).join("")}</div></section></main>
<footer>${p.titulo} · ${p.telefono}</footer></body></html>`);
