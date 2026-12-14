import {env} from 'cloudflare:workers'
const e:any=env, db=e.DB
const hex=(x:any)=>Array.from(new Uint8Array(x),i=>i.toString(16).padStart(2,'0')).join('')
const enc=(s:string)=>new TextEncoder().encode(s)
const digest=async(s:string)=>hex(await crypto.subtle.digest('SHA-256',enc(s)))
export async function POST(r:Request){
const fail=(error:string)=>Response.json({error},{status:400})
if(!r.headers.get('content-type')?.startsWith('application/json')||r.headers.get('sec-fetch-site')==='cross-site')return fail('Yêu cầu không hợp lệ')
const body=await r.text()
if(body.length>200000)return fail('Vượt giới hạn lưu trữ')
const {op,name,pw,data,message}=JSON.parse(body)
const sql=(s:string,...args:any[])=>db.prepare(s).bind(...args)
let session=await digest(r.headers.get('cookie')?.match(/efw=([\w-]+)/)?.[1]||'')
if(['login','register'].includes(op)){
if(!/^[a-zA-Z0-9_.-]{3,32}$/.test(name)||typeof pw!='string'||pw.length<8)return fail('Tên 3–32 ký tự không dấu, mật khẩu từ 8 ký tự.')
const old=await sql('SELECT * FROM learners WHERE name=?',name).first()
const salt=old?.salt||crypto.randomUUID(),key=await crypto.subtle.importKey('raw',enc(pw),'PBKDF2',false,['deriveBits'])
const hash=hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc(salt),iterations:100000,hash:'SHA-256'},key,256))
if(op==='register'){if(old)return fail('Tên đã được dùng')
await sql('INSERT INTO learners(name,salt,hash) VALUES(?,?,?)',name,salt,hash).run()}
else if(old?.hash!==hash)return fail('Thông tin đăng nhập chưa đúng')
const token=crypto.randomUUID()
await sql('UPDATE learners SET session=?,expires=? WHERE name=?',await digest(token),Date.now()+2592000000,name).run()
return Response.json({name,data:JSON.parse(old?.progress||'{}')},{headers:{'Set-Cookie':'efw='+token+'; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000'}})
}
const u=await sql('SELECT * FROM learners WHERE session=? AND expires>?',session,Date.now()).first()
if(op==='me')return Response.json({name:u?.name,data:JSON.parse(u?.progress||'{}'),ai:!!e.OPENAI_API_KEY})
if(!u)return fail('Vui lòng đăng nhập lại')
if(op==='save'&&data&&typeof data==='object')await sql('UPDATE learners SET progress=? WHERE session=?',JSON.stringify(data),session).run()
if(op==='logout')await sql('UPDATE learners SET session=NULL WHERE session=?',session).run()
if(op==='ask'){
if(!e.OPENAI_API_KEY||typeof message!=='string'||message.length>6000)return fail('Kiểm tra cấu hình AI và độ dài câu hỏi')
if(!(await sql('UPDATE learners SET last_ai=? WHERE session=? AND last_ai<?',Date.now(),session,Date.now()-5000).run()).meta.changes)return fail('Hãy đợi 5 giây giữa hai lượt.')
const res=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+e.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-4.1-mini',store:false,instructions:'Patient workplace English tutor. Follow language mode. Give concise examples, explain mistakes, invite self correction. Never score pronunciation from text.',input:message,max_output_tokens:650})})
if(!res.ok)return fail('Không kết nối được gia sư')
return Response.json({answer:(await res.json() as any).output.at(-1).content[0].text})}
return Response.json({ok:true})
}
