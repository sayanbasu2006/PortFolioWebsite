import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";
import ts from "typescript";

const source = readFileSync(new URL("../src/data/projects.ts", import.meta.url),"utf8");
const { outputText } = ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}});
const evaluationSource=readFileSync(new URL("../src/data/researchEvaluation.ts", import.meta.url),"utf8");
const evaluationJS=ts.transpileModule(evaluationSource,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
const evaluationURL="data:text/javascript;base64,"+Buffer.from(evaluationJS).toString("base64");
const projectJS=outputText.replace('"./researchEvaluation"',JSON.stringify(evaluationURL));
const {projects,getProject} = await import("data:text/javascript;base64,"+Buffer.from(projectJS).toString("base64"));

test("all six curated exhibits have unique stable slugs, real local artwork and case studies",()=>{
  assert.equal(projects.length,6);
  assert.deepEqual(projects.map(p=>p.numeral),["I","II","III","IV","V","VI"]);
  assert.equal(new Set(projects.map(p=>p.slug)).size,6);
  for(const project of projects) {
    assert.match(project.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(getProject(project.slug),project);
    assert.ok(project.art.startsWith("/assets/gallery/"));
    const asset = new URL("../public"+project.art,import.meta.url);
    assert.ok(existsSync(asset) && statSync(asset).size > 1000);
    assert.ok(project.overview && project.problem && project.artAlt && project.results);
    assert.ok(project.architecture.length >= 3 && project.implementation.length >= 2 && project.features.length >= 4);
  }
  assert.equal(getProject("nonexistent"),undefined);
});

test("CardioLens uses only the supplied held-out metrics and explicitly limits clinical use",()=>{
  const project=getProject("cardiolens-ai");
  assert.deepEqual(project.metrics.map(m=>[m.value,m.fraction]),[["80.33%",0.8032786885245902],["0.8918",0.8917748917748918]]);
  assert.match(project.results,/61 records/);
  assert.match(project.disclaimer,/not a clinical diagnostic tool/);
  assert.match(project.research,/Indian Council of Medical Research/);
  assert.equal(projects.filter(p=>p.metrics).length,1);
});

test("project links and Aeronet segments stay within supplied evidence",()=>{
  const links=projects.flatMap(p=>p.repository?[p.repository]:[]);
  assert.deepEqual(links,["https://github.com/sayanbasu2006/OnlineCodingContestManagementSystem"]);
  const aeronet=getProject("aeronet");
  for(const vlan of ["Admin","Student","IoT","Server","Management","Guest"])assert.ok(aeronet.features[0].includes(vlan));
  assert.ok(!/\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(JSON.stringify(aeronet)));
});
