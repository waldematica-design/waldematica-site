import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ts = require('typescript');
function load(path, imports = {}) {
  const src = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const result = ts.transpileModule(src, {fileName:path, reportDiagnostics:true, compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,strict:true,esModuleInterop:true}});
  assert.equal(result.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0,path);
  const mod={exports:{}};
  new Function('require','module','exports',result.outputText)(name=>{if(name in imports)return imports[name];throw Error(`Unexpected import: ${name}`)},mod,mod.exports);
  return mod.exports;
}
const session=load('src/lib/free-course-session.ts');
process.env.SUPABASE_URL='https://fixture.supabase.co';
process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='sb_publishable_fixture';
delete process.env.NEXT_PUBLIC_WALDEMATICA_SHARED_SESSION;
assert.equal(session.freeCourseSessionConfig(),null);
process.env.NEXT_PUBLIC_WALDEMATICA_SHARED_SESSION='1';
delete process.env.NEXT_PUBLIC_WALDEMATICA_COOKIE_DOMAIN;
assert.equal(session.freeCourseSessionConfig().cookieOptions.name,'waldematica-conta-local-v1');
process.env.NEXT_PUBLIC_WALDEMATICA_COOKIE_DOMAIN='.waldematica.com.br';
const cfg=session.freeCourseSessionConfig();
assert.equal(cfg.cookieOptions.name,'waldematica-conta-v1');
assert.equal(cfg.cookieOptions.secure,true);
assert.equal(cfg.cookieOptions.domain,'.waldematica.com.br');
assert.equal(cfg.key,'sb_publishable_fixture');
process.env.NEXT_PUBLIC_WALDEMATICA_COOKIE_DOMAIN='.evil.example';
assert.equal(session.freeCourseSessionConfig(),null);
process.env.NEXT_PUBLIC_WALDEMATICA_COOKIE_DOMAIN='.waldematica.com.br';
assert(session.hasSharedCourseCookie(['waldematica-conta-v1.0'],cfg.cookieOptions.name));
assert(!session.hasSharedCourseCookie(['waldematica-conta-v10'],cfg.cookieOptions.name));
const account={id:'user-fixture',email:'pessoa@example.test',email_confirmed_at:'2026-12-11',is_anonymous:false,user_metadata:{display_name:'Pessoa de teste'}};
for(const candidate of [null,{...account,email_confirmed_at:null},{...account,is_anonymous:true},{...account,email:undefined}])assert.equal(session.confirmedCourseUser(candidate,null),null);
assert.equal(session.confirmedCourseUser(account,{message:'invalid'}),null);
assert.equal(session.confirmedCourseUser(account,null),account);
let cookieNames=[], authenticUser=account, authError=null, authCalls=0;
const auth=load('src/lib/free-course-auth.ts',{
  'server-only':{},'./free-course-session':session,
  'next/headers':{cookies:async()=>({getAll:()=>cookieNames.map(name=>({name,value:'fixture'})),set:()=>{}})},
  '@supabase/ssr':{createServerClient:(url,key,options)=>{assert.equal(url,cfg.url);assert.equal(key,cfg.key);assert.equal(options.cookieOptions.name,cfg.cookieOptions.name);return {auth:{getUser:async()=>{authCalls++;return {data:{user:authenticUser},error:authError}}}}}},
});
assert.equal(await auth.getConfirmedFreeCourseUser(),null);assert.equal(authCalls,0);
cookieNames=['waldematica-conta-v1.0'];assert.equal(await auth.getConfirmedFreeCourseUser(),account);assert.equal(authCalls,1);
authError={message:'invalid'};assert.equal(await auth.getConfirmedFreeCourseUser(),null);authError=null;
let currentUser=null, legacy=false;
const route=load('src/app/api/leads/free-course/route.ts',{
 'next/server':{NextResponse:{json:(data,opts)=>new Response(JSON.stringify(data),opts)}},
 '../../../cursos-gratis/free-course-access':{FREE_COURSE_COOKIE:'legacy',hasValidFreeCourseAccess:()=>legacy},
 '../../../../lib/free-course-auth':{getConfirmedFreeCourseUser:async()=>currentUser},
});
const origin='https://waldematica.com.br';
const req=(body={},requestOrigin=origin)=>({nextUrl:new URL(origin+'/api/leads/free-course'),headers:new Headers({origin:requestOrigin}),cookies:{get:()=>undefined},json:async()=>body});
for(const [user,old,granted,connected] of [[null,false,false,false],[null,true,true,false],[account,false,true,true],[account,true,true,true]]){
 currentUser=user;legacy=old;
 const response=await route.GET(req());assert.deepEqual(await response.json(),{accessGranted:granted,accountConnected:connected,name:connected?'Pessoa de teste':null});assert.equal(response.headers.get('cache-control'),'private, no-store');
}
let calls=[];
const originalFetch=globalThis.fetch;
process.env.SUPABASE_SECRET_KEY='server-only-fixture';
globalThis.fetch=async(url,options)=>{calls.push({url,options,body:JSON.parse(options.body)});return new Response('{}',{status:200})};
try{
 currentUser=null;legacy=true;assert.equal((await route.POST(req({email:'unverified@example.test'}))).status,401);assert.equal(calls.length,0);
 currentUser=account;assert.equal((await route.POST(req({},'https://evil.example'))).status,403);assert.equal((await route.POST(req({website:'bot'}))).status,400);assert.equal((await route.POST(req(null))).status,400);assert.equal(calls.length,0);
 let response=await route.POST(req({email:'attacker@example.test',name:'injected',whatsappMarketingConsent:true}));assert.equal(response.status,200);assert(!response.headers.has('set-cookie'));
 assert.equal(calls[0].body.p_email,account.email);assert.equal(calls[0].body.p_name,'Pessoa de teste');assert.equal(calls[0].body.p_whatsapp_marketing_consent,false);assert.equal(calls[0].body.p_email_marketing_consent,false);assert.equal(calls[0].body.p_source,'curso_gratis');assert.equal(calls[0].options.headers.apikey,'server-only-fixture');
 response=await route.POST(req({whatsapp:'(19) 99999-9999',whatsappMarketingConsent:true,emailMarketingConsent:true}));assert.equal(response.status,200);assert.equal(calls[1].body.p_whatsapp_marketing_consent,true);assert.equal(calls[1].body.p_email_marketing_consent,true);
 globalThis.fetch=async()=>new Response('{}',{status:503});assert.equal((await route.POST(req())).status,503);
}finally{globalThis.fetch=originalFetch;}
const jsx=(type,props)=>({type,props});
const page=load('src/app/cursos-gratis/plataforma/page.tsx',{
 'react/jsx-runtime':{jsx,jsxs:jsx},'next/headers':{cookies:async()=>({get:()=>({value:'legacy-fixture'})})},'next/navigation':{redirect:p=>{throw Error('redirect:'+p)}},'next/font/google':{Geist:()=>({className:'fixture'})},'./FreePlatformDemo':{__esModule:true,default:'FreePlatformDemo'},'./FreeCourseAccessEvent':{__esModule:true,default:'FreeCourseAccessEvent'},'../free-course-access':{FREE_COURSE_COOKIE:'legacy',hasValidFreeCourseAccess:()=>legacy},'../../../lib/free-course-auth':{getConfirmedFreeCourseUser:async()=>currentUser},'./demo-global.css':{},
});
currentUser=null;legacy=false;await assert.rejects(page.default(),/redirect:\/cursos-gratis/);
legacy=true;assert.equal((await page.default()).props.children[1].type,'FreePlatformDemo');
currentUser=account;legacy=false;const signed=await page.default();assert.equal(signed.props.children[0].type,'FreeCourseAccessEvent');assert.equal(signed.props.children[1].type,'FreePlatformDemo');
for(const file of ['src/proxy.ts','src/app/cursos-gratis/FreeCoursePlayer.tsx','src/app/cursos-gratis/plataforma/FreeCourseAccessEvent.tsx']){
 const src=readFileSync(new URL(`../${file}`,import.meta.url),'utf8');const result=ts.transpileModule(src,{fileName:file,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}});assert.equal(result.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0,file);
}
console.log('Conta dos cursos gratuitos: configuração, autenticação, legado, autorização, captação de contatos e página protegida aprovados em simulação.');
