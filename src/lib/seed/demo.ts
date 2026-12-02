"use client";

import { doc, getDocFromServer, serverTimestamp, setDoc, Timestamp, type Firestore } from "firebase/firestore";
import type { FirebaseStorage } from "firebase/storage";
import { SETTINGS_KEYS } from "@/lib/model/settings";
import type { PageDoc } from "@/lib/model/types";
import { saveTemplate } from "@/lib/services/library";
import { getMedia, toMediaRef, uploadMedia } from "@/lib/services/media";
import { createPage, isSlugAvailable, publishPage, type Actor } from "@/lib/services/pages";
import { initializeSettings } from "@/lib/services/settings";
import { DEMO_DESCRIPTION, DEMO_SLUG, DEMO_TITLE, demoPage, demoSettings, templates, type MediaMap } from "./content";

export const DEMO_PAGE_ID = "magnetic-bingos-especiales";

type SeedReport = { created: string[]; skipped: string[]; warnings: string[]; publishedSlug: string | null };

export const DEMO_ASSETS = [
  ["logo-magnetic", "logo-magnetic.png", "Magnetic"],
  ["logo-magnetic-white", "logo-magnetic-white.png", "magnetic"],
  ["logo-mnet", "logo-mnet.png", "mnet"],
  ["logo-geniality", "logo-geniality.png", "GEN.iality – Crea y comparte"],
  ["favicon-magnetic", "favicon-magnetic.png", "Icono Magnetic"],
  ["hero", "img-01-1920x890.jpeg", "Celebración con asistentes a un evento"],
  ["balotas", "balotas.png", "Balotas de bingo de colores"],
  ["carton-imagenes", "img-11-441x617.png", "Cartón de bingo con imágenes"],
  ["carton-palabras", "img-12-440x617.png", "Cartón de bingo con palabras"],
  ["carton-numeros", "img-13-441x617.png", "Cartón de bingo con números"],
  ["carton-mezclado", "img-14-440x617.png", "Cartón de bingo mezclado"],
  ["carton-pistas", "img-15-440x617.png", "Cartón de bingo con pistas"],
  ["detalle-imagenes", "img-16-731x1024.jpeg", "Cartón de bingo con ilustraciones personalizadas"],
  ["detalle-pistas", "img-03-731x1024.jpeg", "Cartón de bingo con una pista de química"],
  ["detalle-numeros", "img-04-731x1024.jpeg", "Cartón de bingo con números"],
  ["detalle-mezclado", "img-05-731x1024.jpeg", "Cartón de bingo con números e imágenes"],
  ["momentos", "img-17-2772x2218.jpeg", "Asistentes juntos durante una celebración"],
  ["escenarios", "img-06-652x435.jpeg", "Estudio de grabación con pantalla verde"],
  ["animacion", "img-07-960x640.jpeg", "Presentador con micrófono"],
  ["produccion", "img-08-450x300.jpeg", "Operador técnico en la sala de producción"],
] as const;

async function seedPage(db: Firestore, actor: Actor, media: MediaMap, report: SeedReport, log: (msg: string) => void) {
  const snap = await getDocFromServer(doc(db, "pages", DEMO_PAGE_ID));
  const existing = snap.data() as PageDoc | undefined;
  if (!existing) {
    if (!(await isSlugAvailable(db, DEMO_SLUG))) {
      report.warnings.push(`El slug /${DEMO_SLUG} ya está en uso.`);
      return;
    }
    log("Creando la página Bingos Especiales…");
    await createPage(db, actor, {
      id: DEMO_PAGE_ID,
      name: DEMO_TITLE,
      slug: DEMO_SLUG,
      data: demoPage(media),
      seo: {
        title: `Magnetic · ${DEMO_TITLE}`,
        description: DEMO_DESCRIPTION,
        ogImage: media.hero ?? null,
        noindex: false,
      },
    });
    report.created.push(`pages/${DEMO_PAGE_ID}`);
  } else {
    report.skipped.push(`pages/${DEMO_PAGE_ID}`);
    if (existing.status === "published" && existing.publishedSlug === DEMO_SLUG) {
      report.publishedSlug = DEMO_SLUG;
      return;
    }
    // Solo reintenta la primera publicación si el borrador inicial sigue intacto.
    if (existing.slug !== DEMO_SLUG || existing.status !== "draft" || existing.versionCount !== 0
      || existing.draftRevision !== 1 || !(existing.updatedAt instanceof Timestamp)
      || !(existing.createdAt instanceof Timestamp) || !existing.updatedAt.isEqual(existing.createdAt)) {
      report.warnings.push("La página Bingos Especiales ya existe con cambios. Publícala desde el editor para aplicar esos cambios.");
      return;
    }
  }

  log("Publicando Bingos Especiales…");
  const result = await publishPage(db, actor, DEMO_PAGE_ID, { expectedRevision: 1, note: "Publicación inicial de Magnetic" });
  report.created.push(`publishedPages/${result.slug}`);
  report.publishedSlug = result.slug;
}

/** Inicializa la página y sus recursos en un CMS nuevo. Conserva los ajustes ya editados. */
export async function runDemoSeed(db: Firestore, storage: FirebaseStorage, actor: Actor, log: (msg: string) => void = () => {}): Promise<SeedReport> {
  const report: SeedReport = { created: [], skipped: [], warnings: [], publishedSlug: null };
  const media: MediaMap = {};

  for (const [key, filename, alt] of DEMO_ASSETS) {
    const id = `magnetic-${key}`;
    const existing = await getMedia(db, id);
    if (existing) {
      media[key] = toMediaRef(existing);
      report.skipped.push(`media/${id}`);
      continue;
    }

    log(`Cargando ${alt}…`);
    const response = await fetch(`/seed/${filename}`);
    if (!response.ok) throw new Error(`No se pudo cargar el recurso de demostración: ${filename}.`);
    const file = new File([await response.blob()], filename, { type: filename.endsWith(".png") ? "image/png" : "image/jpeg" });
    const uploaded = await uploadMedia(db, storage, actor, file, { scope: "shared" }, {
      id,
      alt,
      displayName: alt,
      tags: ["demo", "magnetic"],
      onProgress: ({ percent }) => log(`Subiendo ${alt}… ${percent}%`),
    }).promise;
    media[key] = toMediaRef(uploaded);
    report.created.push(`media/${id}`);
  }

  const permissionsRef = doc(db, "config", "permissions");
  if (!(await getDocFromServer(permissionsRef)).exists()) {
    await setDoc(permissionsRef, { editorsCanPublish: false, updatedAt: serverTimestamp(), updatedBy: actor.uid });
    report.created.push("config/permissions");
  }

  log("Creando plantillas…");
  for (const t of templates(media)) {
    const exists = await getDocFromServer(doc(db, "templates", t.id));
    if (exists.exists()) {
      report.skipped.push(`templates/${t.id}`);
      continue;
    }
    await saveTemplate(db, actor, { ...t, builtIn: true });
    report.created.push(`templates/${t.id}`);
  }

  await seedPage(db, actor, media, report, log);
  if (report.publishedSlug) {
    log("Configurando los ajustes de Magnetic…");
    const settings = demoSettings(media);
    for (const key of SETTINGS_KEYS) {
      const created = await initializeSettings(db, actor, key, settings[key]);
      report[created ? "created" : "skipped"].push(`globalSettings/${key}`);
    }
  }

  return report;
}
