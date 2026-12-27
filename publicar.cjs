const fs=require('fs')
const base=new URL(process.env.URL||process.argv[2]).origin
fs.mkdirSync('public',{recursive:true})
for(const file of fs.readdirSync('.').filter(x=>/\.(png|jpg|webp|woff2|txt)$/.test(x)))fs.copyFileSync(file,'public/'+file)
for(const page of ['index.html','en.html']){
 const url=base+'/'+(page==='index.html'?'':page)
 const html=fs.readFileSync(page,'utf8').replaceAll('content="/og-', 'content="'+base+'/og-').replaceAll('hreflang="en" href="/','hreflang="en" href="'+base+'/').replaceAll('hreflang="es-GT" href="/','hreflang="es-GT" href="'+base+'/').replace('<style>', '<link rel="canonical" href="'+url+'"><meta property="og:url" content="'+url+'"><style>')
 fs.writeFileSync('public/'+page,html)
}
fs.writeFileSync('public/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+base+'/</loc></url><url><loc>'+base+'/en.html</loc></url></urlset>')
fs.writeFileSync('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml')
