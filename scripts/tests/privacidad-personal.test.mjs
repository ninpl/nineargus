import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const leer = (ruta) => readFileSync(resolve(raiz, ruta), "utf8");

test("el README conserva todas las secciones de la plantilla personal", () => {
  const documento = leer("README.md");
  const secciones = [...documento.matchAll(/^## <samp>(.*?)<\/samp>$/gm)].map((coincidencia) => coincidencia[1]);
  assert.deepEqual(secciones, ["Configuracion", "Dependencias", "Descargar", "Colaboradores", "Agradecimientos", "Politica de seguridad", "Licencia"]);
  for (const bloque of ["insignias:inicio", "insignias:fin", "idiomas:inicio", "idiomas:fin", "code-signing-policy", "VOLVER ARRIBA"])
    assert(documento.includes(bloque), `Falta el bloque ${bloque}`);
});

test("el README no carga imágenes remotas y sus recursos locales existen", () => {
  const documento = leer("README.md");
  const recursos = [...documento.matchAll(/\b(?:src|srcset)="([^"]+)"/g)].map((coincidencia) => coincidencia[1]);
  assert(recursos.length > 0);
  for (const recurso of recursos) {
    assert(recurso.startsWith("./"), `Recurso externo: ${recurso}`);
    assert(existsSync(resolve(raiz, recurso)), `Recurso inexistente: ${recurso}`);
  }
});

test("la compilación personal mantiene desactivado el actualizador integrado", () => {
  const manifest = JSON.parse(leer("resources/app.json"));
  assert.equal(manifest.updater.enabled, false);
  const inicializador = leer("src-gpui/src/updater.rs");
  assert.match(inicializador, /\["enabled"\][\s\S]{0,80}unwrap_or\(true\)/);
  assert.match(inicializador, /if !enabled[\s\S]{0,90}UpdatePhase::Disabled|if !enabled[\s\S]{0,90}updater\.disabled/);
});

test("la publicación y los servicios externos heredados se restringen al origen", () => {
  const entradas = {
    "release.yml": "verify",
    "website.yml": "website",
    "winget.yml": "winget",
    "nightly.yml": "changes",
    "signpath-test.yml": "sign",
    "issue-ai.yml": "triage",
    "issue-triage.yml": "triage",
    "comment-guard.yml": "guard",
  };
  for (const [archivo, entrada] of Object.entries(entradas)) {
    const flujo = leer(`.github/workflows/${archivo}`);
    const tarea = new RegExp(`^  ${entrada}:\\r?\\n([\\s\\S]*?)(?=^  [a-z][\\w-]*:|(?![\\s\\S]))`, "m").exec(flujo);
    assert(tarea, `Falta la tarea ${entrada} de ${archivo}`);
    assert.match(tarea[1], /if: (?:>-\r?\n\s+)?github\.repository == 'Ray-lea\/Argus'/, archivo);
  }
  const nocturno = leer(".github/workflows/nightly.yml");
  for (const tarea of ["links", "triage"]) {
    const bloque = new RegExp(`^  ${tarea}:\\r?\\n([\\s\\S]*?)(?=^  [a-z][\\w-]*:|(?![\\s\\S]))`, "m").exec(nocturno);
    assert(bloque && bloque[1].includes("github.repository == 'Ray-lea/Argus'"), `La tarea ${tarea} de nightly.yml debe quedar restringida al repositorio original`);
  }
  assert.match(leer(".github/workflows/nightly.yml"), /if: always\(\) && github\.repository == 'Ray-lea\/Argus'/);
  const publicacion = leer(".github/workflows/release.yml");
  for (const tarea of ["verify", "check", "build", "manifest", "accept", "publish"]) {
    const bloque = new RegExp(`^  ${tarea}:\\r?\\n([\\s\\S]*?)(?=^  [a-z][\\w-]*:|(?![\\s\\S]))`, "m").exec(publicacion);
    assert(bloque && bloque[1].includes("github.repository == 'Ray-lea/Argus'"), `La tarea ${tarea} de release.yml debe quedar restringida al repositorio original`);
  }
  assert.match(publicacion, /website:\r?\n\s+needs: publish\r?\n\s+if: \$\{\{ github\.repository == 'Ray-lea\/Argus' && vars\.ARGUS_WEBSITE_DEPLOY == 'true' \}\}/);
  assert.match(publicacion, /winget:\r?\n\s+needs: publish\r?\n\s+if: \$\{\{ !contains\(github\.ref_name, '-'\) && vars\.ARGUS_WINGET_PUBLISH == 'true' \}\}/);
});
