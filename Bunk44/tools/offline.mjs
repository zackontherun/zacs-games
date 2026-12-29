// Run npm run build first. Keep the private preview outside the Pages tree.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { extname } from 'node:path'
import { build } from 'esbuild'
const output=process.argv[2]
if (!output || !output.endsWith('.html') || output==='index.html') throw Error('Provide a preview HTML output path')
const url=file=>'data:'+({'.woff2':'font/woff2','.webp':'image/webp','.jpg':'image/jpeg','.mp3':'audio/mpeg'}[extname(file)]||'application/octet-stream')+';base64,'+readFileSync(file).toString('base64')
let html=readFileSync('index.html','utf8').replace(/<link rel="preload".*?>/g,'').replace('assets/fonts/form.woff2',url('assets/fonts/form.woff2'))
const resources={}
for(const path of readdirSync('assets',{recursive:true})) if(extname(path)) resources['assets/'+path]=url('assets/'+path)
const bundle = await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',target:['es2021','safari15'],write:false,plugins:[{
 name:'local-assets',
 setup(builder){
  builder.onLoad({filter:/\/(net|paper)\.js$/},({path})=>{
   let contents=readFileSync(path,'utf8').replace('fetch(url,','fetch(embedded[url],').replace('url(assets/fonts/${f})','url(${embedded["assets/fonts/"+f]})')
   return {contents}
  })
 }
}]})
const script='(()=>{const embedded='+JSON.stringify(resources)+';'+bundle.outputFiles[0].text+'})();'
writeFileSync(output,html.replace('<script src="night.js"></script>',()=>'<script>'+script.replace(/<\/script/gi,'<\\/script')+'</script>'))
