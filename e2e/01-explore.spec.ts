import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test("admin publica Bingos Especiales desde los datos de demostración", async ({ page }) => {
  await login(page);
  await page.getByRole("button", { name: /Datos de demostración/ }).click();
  await page.getByRole("button", { name: "Inicializar" }).click();
  await expect(page.getByText("Datos de demostración listos")).toBeVisible({ timeout: 90_000 });
  await expect(page.getByTestId("page-row-bingos-especiales")).toContainText("Publicada");

  await page.goto("/bingos-especiales");
  await expect(page).toHaveTitle("Magnetic · Bingos Especiales");
  await expect(page.getByRole("heading", { name: "Bingo", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "BINGO", exact: true }).first()).toHaveAttribute("aria-current", "page");

  const headings = [
    "Bingos Especiales", "Nuevas maneras de jugar", "Bingo Presencial", "Bingo Virtual",
    "Maneras de jugar", "Bingo con imágenes", "Bingo con pistas", "Bingo con números",
    "Mezclado", "Presentes en todos los momentos", "Servicios Adicionales",
    "¡Permítenos transformar la manera de realizar BINGOS en tu empresa!",
  ];
  await expect(page.locator("main h2")).toHaveText(headings);
  await expect(page.getByRole("img", { name: "Cartón de bingo con palabras" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cartones", exact: true })).toHaveCount(2);
  await expect(page.getByRole("img", { name: "GEN.iality – Crea y comparte" })).toBeVisible();

  await page.getByRole("link", { name: "Conoce cómo funciona" }).click();
  await expect(page).toHaveURL(/#bingo-con-imagenes$/);
  await page.getByRole("link", { name: "¡Conversemos!" }).click();
  await expect(page).toHaveURL(/#contacto$/);
  await expect(page.getByRole("link", { name: "Whatsapp: +57 3017036890" })).toHaveAttribute("href", "https://wa.me/573017036890");
  await expect(page.getByRole("link", { name: "SOLICITAR ASESORÍA" })).toHaveAttribute("href", /^https:\/\/wa\.me\/573017036890\?text=/);
  await page.screenshot({ path: "test-results/shots/bingos-especiales-desktop.png", fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Bingos Especiales" })).toBeVisible();
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(page.getByRole("link", { name: "BINGO", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Contacto", exact: true }).click();
  await expect(page).toHaveURL(/#contacto$/);
  await page.screenshot({ path: "test-results/shots/bingos-especiales-mobile.png", fullPage: true });
});
