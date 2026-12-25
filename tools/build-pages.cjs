'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),destination=path.resolve(process.argv[2]||'_site'),catalog=require('../catalog.json');
assert.notEqual(destination,root);
if(fs.existsSync(destination)){assert.ok(fs.statSync(destination).isDirectory());assert.equal(fs.readdirSync(destination).length,0,'Build destination must be empty');}
else fs.mkdirSync(destination,{recursive:true});
function copy(relative){const f=path.join(root,relative),target=path.join(destination,relative);fs.mkdirSync(path.dirname(target),{recursive:true});fs.cpSync(f,target,{recursive:true});}
for(const f of ['index.html','gallery.css','gallery.js','art','catalog.json','robots.txt','sitemap.xml'])copy(f);
for(const c of catalog.components)for(const item of [c.entry,c.style,c.script,c.art,'examples/index.html','examples/demo.css','examples/demo.js',c.exampleScenario])copy(path.join(c.slug,item));
function walk(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);}
const files=walk(destination);assert.equal(files.filter(f=>f.endsWith('.html')).length,1+catalog.components.length*2);assert.equal(files.filter(f=>f.endsWith('.webp')).length,catalog.components.length+1);
const site='https://brajesh31-dev.github.io/black-clover-fan-ui/',urls=['',...catalog.components.map(c=>c.slug+'/')].map(p=>site+p);
const sourceHtml=fs.readFileSync(path.join(destination,'index.html'),'utf8'),sitemap=fs.readFileSync(path.join(destination,'sitemap.xml'),'utf8'),robots=fs.readFileSync(path.join(destination,'robots.txt'),'utf8');
assert.ok(sourceHtml.includes('<link rel="canonical" href="'+site+'">'));
assert.ok(sourceHtml.includes('<meta name="description" content="'));
assert.equal(new Set(urls).size,1+catalog.components.length);
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]),urls);
assert.ok(robots.includes('Sitemap: '+site+'sitemap.xml'));
for(const url of urls)assert.ok(fs.existsSync(path.join(destination,url.slice(site.length),'index.html')));
console.log('Pages artifact',files.length,'runtime and example files.');
