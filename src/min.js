// Minify the <style> and inline <script> blocks of a built page; the HTML around them is left as it is.
const fs=require('fs'),{minify}=require('terser'),csso=require('csso');
(async()=>{for(const f of process.argv.slice(2)){
 let h=fs.readFileSync(f,'utf8');const before=h.length;
 const parts=[];let re=/<(style|script)(\s[^>]*)?>([\s\S]*?)<\/\1>/g,m,last=0,out='';
 while((m=re.exec(h))){out+=h.slice(last,m.index);last=re.lastIndex;const [all,tag,attrs='',body]=m;
  if(tag==='style'){out+=`<style${attrs}>`+csso.minify(body,{restructure:false,comments:false}).css+'</style>';continue}
  if(/\bsrc=/.test(attrs)||!body.trim()){out+=all;continue}
  // the update check in older copies of the game reads these two lines out of the page text, so they are kept exactly as written
  const keep=[];const b2=body.replace(/\/\*(build|notes)\*\/const [^;]*;/g,x=>{keep.push(x);return `__KEEP${keep.length-1}__();`});
  const r=await minify(b2,{ecma:2020,compress:{passes:1,sequences:false,drop_console:false,keep_fargs:true,keep_fnames:true,keep_classnames:true},mangle:{keep_fnames:true},format:{comments:/^(build|notes)$/,ascii_only:false}});
  let code=r.code.replace(/__KEEP(\d+)__\(\)[;,]?/g,(x,i)=>keep[+i]);if(/__KEEP/.test(code))throw new Error(f+': marker placeholder left');out+=`<script${attrs}>`+code+'</script>'}
 out+=h.slice(last);
 if(!/\/\*build\*\/const BUILD=\d+,MUST=\d+/.test(out))throw new Error(f+': build marker lost');
 if(!/\/\*notes\*\/const NOTES=\[/.test(out))throw new Error(f+': notes marker lost');
 fs.writeFileSync(f,out);console.log(f,before,'->',out.length);
}})().catch(e=>{console.error(e);process.exit(1)});
