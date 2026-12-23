// Vercel function: reads the latest headlines from sarkariresult.com
module.exports=async(req,res)=>{try{const h=await(await fetch('https://www.sarkariresult.com/',{headers:{'user-agent':'Mozilla/5.0'}})).text();const seen=new Set,out=[];
for(const m of h.matchAll(/<a[^>]+href=["'](https:\/\/www\.sarkariresult\.com\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)){const t=m[2].replace(/<[^>]+>/g,'').trim();if(t.length>20&&!seen.has(t)){seen.add(t);out.push({t,u:m[1]})}if(out.length===20)break}
res.setHeader('Cache-Control','s-maxage=600');res.json(out)}catch(e){res.status(502).json([])}};
