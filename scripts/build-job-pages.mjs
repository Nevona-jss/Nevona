import { mkdir, readFile, writeFile } from "node:fs/promises";

const jobs = JSON.parse(await readFile("src/data/jobs.json", "utf8"));
const template = await readFile("dist/index.html", "utf8");
const escapeHtml = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

for (const job of jobs) {
  const title = escapeHtml(job.content.uz.title + " | NEVONA");
  const description = escapeHtml(job.content.uz.summary);
  const route = `/careers/${job.slug}/`;
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/((?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_, prefix) => prefix + title)
    .replace(/((?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, prefix) => prefix + description)
    .replace(/(property="og:url" content=")[^"]*/, (_, prefix) => prefix + "https://nevona.uz" + route);
  await mkdir("dist" + route, { recursive: true });
  await writeFile("dist" + route + "index.html", html);
}
