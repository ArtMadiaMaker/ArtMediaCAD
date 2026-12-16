import fs from 'node:fs'
import path from 'node:path'
const root=path.resolve(process.argv[2]||'.')
const out=path.resolve(process.argv[3]||'apps/web/public')
const read=f=>fs.readFileSync(path.join(root,f),'utf8')
const lock=JSON.parse(read('package-lock.json')).packages
const lines=['ArtMediaCAD | Independent modification of Layerling and SketchForge-3D',
'Copyright (C) 2026 layerling contributors.','Copyright (C) 2026 SketchForge contributors.',
'GNU AGPL-3.0-only. No warranty. See the source link in the application for the modified source.',
'This software uses facilities of the Open CASCADE Technology software.',
'The browser loads occt-wasm.wasm as a separate file. To substitute a modified build, replace it under /occt/5.27.0/ in the static export before serving.',
read('LICENSE')]
function include(dir,file){lines.push(dir+'/'+file,read(dir+'/'+file))}
for(const font of ['resource-han-rounded','zen-maru-gothic'])include('fonts/'+font,'OFL.txt')
const missing=[]
for(const [pkg,meta] of Object.entries(lock)){
 if(!pkg||meta.dev||!fs.existsSync(path.join(root,pkg)))continue
 const name=pkg.split('node_modules/').pop()
 lines.push(name+' '+meta.version+' | '+meta.license)
 const files=fs.readdirSync(path.join(root,pkg)).filter(n=>/^(licen[cs]e|copying|notice|OCCT_LGPL_EXCEPTION|SOURCE\.txt)/i.test(n))
 for(const file of files)include(pkg,file)
 if(!files.length){
  if(name.startsWith('@next/'))include('node_modules/next','license.md')
  else if(name==='client-only')include('node_modules/react','LICENSE')
  else if(meta.license==='MIT'){
   if(name==='qrcode-generator')lines.push('Copyright (c) 2009 Kazuhiko Arase')
   else if(name==='@jscadui/3mf-export')lines.push('Copyright (c) 2021 Davor Hrg | https://github.com/hrgdavor/jscadui')
   else if(name==='@nodable/entities')lines.push('Copyright (c) 2026 Nodable | https://github.com/nodable/val-parsers')
   else missing.push(name)
   const text=read('node_modules/react/LICENSE')
   lines.push(text.slice(text.indexOf('Permission is hereby granted')))
  }else missing.push(name)
 }
}
fs.mkdirSync(out,{recursive:true})
fs.writeFileSync(path.join(out,'CAD-NOTICES.txt'),lines.join('\n\n'))
console.log('Verify copyright statements for:',missing)
