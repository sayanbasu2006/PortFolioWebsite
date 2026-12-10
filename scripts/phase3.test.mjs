import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import ts from "typescript";
const toModule=async(file, replacements={})=>{
 const source=readFileSync(new URL("../src/data/"+file+".ts",import.meta.url),"utf8");
 let output=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
 for(const [from,to] of Object.entries(replacements)) output=output.replace(JSON.stringify(from),JSON.stringify(to));
 const url="data:text/javascript;base64,"+Buffer.from(output).toString("base64");
 return {exports:await import(url),url};
};
const {exports:{volumes,romanPage}}=await toModule("skills");
const {exports:{cardioEvaluation:evaluation},url}=await toModule("researchEvaluation");
const {exports:{research}}=await toModule("research",{"./researchEvaluation":url});
const {exports:{researchJournal}}=await toModule("researchJournal",{"./researchEvaluation":url});
test("seven distinct volumes provide real, numbered manuscript pages and safe references",()=>{
 assert.deepEqual(volumes.map(v=>v.numeral),["I","II","III","IV","V","VI","VII"]);
 assert.equal(new Set(volumes.map(v=>v.leather)).size,7);
 assert.equal(new Set(volumes.map(v=>v.slug)).size,7);
 const anchors=new Set(["research-chamber","exhibit-cardiolens-ai","exhibit-sepsis-early-warning","exhibit-coding-contest-system","exhibit-aeronet","exhibit-resume-ats-parser","exhibit-treasure-pathfinding"]);
 for(const volume of volumes){
  assert.equal(volume.pages.length,4);
  assert.ok(volume.latin&&volume.title);
  for(const p of volume.pages){
   assert.ok(p.title&&p.prose&&p.topics.length>=4);
   for(const l of p.links??[])assert.ok(l.href.startsWith("https://")||anchors.has(l.href.slice(1)));
  }
 }
 assert.equal(romanPage(3),"IV");
});
test("aggregate evaluation artifact matches its saved sample, confusion matrix and ROC-AUC",()=>{
 const matrix=evaluation.confusion_matrix;
 assert.equal(matrix.flat().reduce((a,b)=>a+b,0),evaluation.n);
 assert.equal((matrix[0][0]+matrix[1][1])/evaluation.n,evaluation.accuracy);
 assert.equal(evaluation.n,61);
 assert.equal(evaluation.developmentRows,241);
 assert.equal(evaluation.features,14);
 assert.equal(evaluation.name,"Calibrated OOF voting");
 assert.deepEqual(Object.keys(evaluation.curves),["roc","pr","calibration"]);
 const roc=evaluation.curves.roc;
 const auc=roc.slice(1).reduce((total,p,i)=>total+(p.x-roc[i].x)*(p.y+roc[i].y)/2,0);
 assert.ok(Math.abs(auc-evaluation.roc_auc)<1e-10);
 for(const points of Object.values(evaluation.curves))for(const p of points)assert.ok(p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1);
 assert.match(research.provenance,/generated visceral-fat/);
 assert.equal(research.publications.length,0);
 assert.equal(researchJournal.length,3);
 assert.equal(researchJournal[0].date,"2026-11-23");
});
test("Chapter III–IV environment assets are local optimized WebP files",()=>{
 for(const asset of ["library/library-interior.webp","research/scholar-study.webp","research/anatomical-folio.webp"]){
  const path=new URL("../public/assets/"+asset,import.meta.url);
  const bytes=readFileSync(path);
  assert.equal(bytes.subarray(8,12).toString(),"WEBP");
  assert.ok(statSync(path).size>10000&&statSync(path).size<350000);
 }
});
