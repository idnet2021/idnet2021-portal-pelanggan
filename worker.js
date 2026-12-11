const GITHUB_ASSET_BASE = 'https://raw.githubusercontent.com/idnet2021/idnet2021-payment/main';
const ADMIN_WA_NUMBER = '6287771410642'; // Ganti nomor WA admin (format 62...)

const WEB_MANIFEST = {
  name: 'IDNET2021 - Portal Pelanggan',
  short_name: 'IDNET2021',
  icons: [
    { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
  ],
  theme_color: '#ffffff',
  background_color: '#ffffff',
  display: 'standalone'
};

const ICON_ASSET_PATHS = new Set([
  '/favicon.ico',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/favicon-48x48.png',
  '/apple-touch-icon.png',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png'
]);

const FAVICON_HEAD_TAGS = `<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="48x48" href="/apple-touch-icon.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#ffffff">`;

const portalHtml = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${FAVICON_HEAD_TAGS}
<title>Portal Pelanggan IDNET2021</title>
<style>
*{box-sizing:border-box}
:root{
  --bg:#eef3f9;
  --surface:#fff;
  --ink:#0f172a;
  --muted:#64748b;
  --navy:#063875;
  --teal:#0d9488;
  --wa:#16a34a;
  --ok:#15803d;
  --ok-bg:#dcfce7;
  --due:#dc2626;
  --due-bg:#fee2e2;
}
body{margin:0;min-height:100vh;background:var(--bg);color:var(--ink);font-family:'Segoe UI',Roboto,Arial,sans-serif;padding-bottom:54px}
.topbar{background:linear-gradient(125deg,#051c3b,#093b73 55%,#0c588d);color:#fff;padding:14px 16px 18px}
.topbar-inner{max-width:720px;margin:auto}
.brand-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.brand-logo{height:50px;width:auto;max-width:210px;object-fit:contain;display:block}
.portal-pill{padding:6px 12px;border-radius:999px;background:rgba(13,148,136,.28);border:1.5px solid #2dd4bf;color:#f0fdfa;font-weight:700;font-size:12px}
.hero-title{margin:12px 0 4px;font-size:20px;font-weight:700}
.hero-sub{margin:0;font-size:13px;color:#dbeafe}
main{max-width:720px;margin:auto;padding:14px}
.card{background:var(--surface);border-radius:16px;padding:16px;margin-bottom:14px;box-shadow:0 4px 14px rgba(15,23,42,.06);border:1px solid #e2ebf5}
.card-head{background:#d7e5f7;color:#0f294a;margin:-16px -16px 14px;padding:11px 16px;border-radius:16px 16px 0 0;font-size:14.5px;font-weight:800}
label{display:block;font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px}
.search-row{display:flex;gap:8px;flex-wrap:wrap}
input{flex:1;min-width:200px;padding:11px 13px;border-radius:10px;border:1px solid #cbd5e1;font-size:15px;color:var(--ink);background:#fff}
button,.wa-btn{padding:11px 18px;border-radius:10px;border:0;background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff;font-size:14px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px}
button:disabled{opacity:.65;cursor:not-allowed}
.wa-btn{background:var(--wa);width:100%;margin-top:8px}
.msg-err{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:var(--due-bg);color:var(--due);font-size:13px;font-weight:600}
.hidden{display:none!important}
.summary-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
.sum-box{border-radius:14px;padding:12px 14px;color:#fff}
.sum-bill{background:linear-gradient(135deg,#063875,#0284c7)}
.sum-arrears{background:linear-gradient(135deg,#991b1b,#ef4444)}
.sum-arrears.clear{background:linear-gradient(135deg,#15803d,#22c55e)}
.sum-label{font-size:12px;font-weight:600;opacity:.95}
.sum-val{font-size:19px;font-weight:800;margin-top:4px;word-break:break-word}
.info-table{width:100%;border-collapse:collapse}
.info-table td{padding:9px 4px;border-bottom:1px solid #edf2f7;font-size:14px;vertical-align:top}
.info-table tr:last-child td{border-bottom:0}
.info-k{color:var(--muted);width:42%;font-weight:600}
.info-v{font-weight:700;color:var(--ink);text-align:right}
.status-list{display:flex;flex-direction:column;gap:10px}
.month-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 12px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;flex-wrap:wrap}
.month-name{font-size:14px;font-weight:700;color:var(--ink)}
.month-sub{font-size:12px;color:var(--muted);margin-top:2px}
.badge{padding:5px 11px;border-radius:999px;font-size:12px;font-weight:800}
.b-paid{background:var(--ok-bg);color:var(--ok)}
.b-unpaid{background:var(--due-bg);color:var(--due)}
.hist-list{display:flex;flex-direction:column;gap:8px}
.hist-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;flex-wrap:wrap}
.hist-title{font-size:13.5px;font-weight:700}
.hist-meta{font-size:12px;color:var(--muted);margin-top:2px}
.hist-amt{font-size:14px;font-weight:800;color:var(--navy)}
.site-footer{position:fixed;left:0;right:0;bottom:0;background:#e5ecf5;border-top:1px solid #cbd5e1;padding:8px 14px}
.footer-inner{max-width:720px;margin:auto;display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#475569}
.online-dot{color:#16a34a;font-weight:700}
@media(max-width:480px){.summary-grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-inner">
    <div class="brand-row">
      <img src="https://raw.githubusercontent.com/idnet2021/idnet2021-payment/refs/heads/main/file_0000000030a08207894fe9bb284b3744.png" alt="IDNET2021" class="brand-logo">
      <span class="portal-pill">🌐 Portal Pelanggan</span>
    </div>
    <h1 class="hero-title">Portal Tagihan Internet IDNET2021</h1>
    <p class="hero-sub">Masukkan ID Pelanggan Anda untuk mengecek tagihan, tunggakan, dan riwayat pembayaran.</p>
  </div>
</header>

<main>
  <section class="card">
    <div class="card-head">🔍 Cek Tagihan dengan ID Pelanggan</div>
    <form id="lookupForm">
      <label for="custCodeInput">ID Pelanggan</label>
      <div class="search-row">
        <input id="custCodeInput" type="text" placeholder="Contoh: IDN00125 atau IDN-8K4M2P" autocomplete="off" required>
        <button id="lookupBtn" type="submit">Cek Tagihan</button>
      </div>
    </form>
    <p id="errBox" class="msg-err hidden"></p>
  </section>

  <section id="resultSection" class="hidden">
    <div class="summary-grid">
      <div class="sum-box sum-bill">
        <div class="sum-label">Jumlah Tagihan (<span id="sMonthLabel">Bulan Ini</span>)</div>
        <div id="sCurrentBill" class="sum-val">Rp0</div>
      </div>
      <div id="sArrearsBox" class="sum-box sum-arrears">
        <div class="sum-label">Total Tunggakan</div>
        <div id="sTotalArrears" class="sum-val">Rp0</div>
      </div>
    </div>

    <div class="card">
      <div class="card-head">📋 Informasi Pelanggan</div>
      <table class="info-table">
        <tr><td class="info-k">Nama pelanggan</td><td id="rName" class="info-v">-</td></tr>
        <tr><td class="info-k">ID Pelanggan</td><td id="rCode" class="info-v">-</td></tr>
        <tr><td class="info-k">Paket Internet</td><td id="rPkg" class="info-v">-</td></tr>
        <tr><td class="info-k">Tagihan <span id="rCurrentLabel">Bulan Ini</span></td><td id="rCurrentFee" class="info-v">-</td></tr>
      </table>
      <a id="waAdminBtn" class="wa-btn" href="#" target="_blank" rel="noopener">💬 Hubungi Admin WhatsApp</a>
    </div>

    <div class="card">
      <div class="card-head">📅 Status Tagihan Bulanan</div>
      <div id="statusList" class="status-list"></div>
    </div>

    <div class="card">
      <div class="card-head">🧾 Riwayat Pembayaran</div>
      <div id="historyList" class="hist-list"></div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="footer-inner">
    <span>© 2021 <strong>IDNET2021</strong>. All rights reserved.</span>
    <span class="online-dot">● Online</span>
  </div>
</footer>

<script>
const $=id=>document.getElementById(id);
const ADMIN_WA='${ADMIN_WA_NUMBER}';
const NAMA_BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const money=n=>'Rp'+Number(n||0).toLocaleString('id-ID');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function labelBulan(ym){
  if(!/^\\d{4}-\\d{2}$/.test(ym||''))return ym||'-';
  const [y,m]=ym.split('-').map(Number);
  return (NAMA_BULAN[m-1]||m)+' '+y;
}

function buildWaLink(cust, currentBill, totalArrears, currentMonth){
  const code=cust.customer_code||'-';
  const name=cust.name||'Pelanggan';
  const msg=
    'Halo Admin IDNET2021, saya ingin konfirmasi tagihan internet:\\n'+
    '• Nama: '+name+'\\n'+
    '• ID Pelanggan: '+code+'\\n'+
    '• Tagihan '+labelBulan(currentMonth)+': '+money(currentBill)+'\\n'+
    '• Total Tunggakan: '+money(totalArrears);
  const cleanPhone=String(ADMIN_WA||'').replace(/\\D/g,'');
  return cleanPhone
    ? ('https://wa.me/'+cleanPhone+'?text='+encodeURIComponent(msg))
    : ('https://wa.me/?text='+encodeURIComponent(msg));
}

async function runLookup(rawCode){
  const code=String(rawCode||'').trim();
  if(!code)return;
  $('errBox').classList.add('hidden');
  $('lookupBtn').disabled=true;
  $('lookupBtn').textContent='Mencari...';

  try{
    const res=await fetch('/api/portal/lookup?code='+encodeURIComponent(code));
    const data=await res.json().catch(()=>({error:'Respon tidak valid'}));
    if(!res.ok)throw new Error(data.error||'Data pelanggan tidak ditemukan.');

    const c=data.customer||{};
    const curMonth=data.current_month||'';
    const curBill=Number(data.current_bill ?? c.monthly_fee ?? 0);
    const totalArrears=Number(data.total_arrears ?? 0);

    $('sMonthLabel').textContent=labelBulan(curMonth);
    $('sCurrentBill').textContent=money(curBill);
    $('sTotalArrears').textContent=money(totalArrears);
    $('sArrearsBox').classList.toggle('clear',totalArrears<=0);

    $('rName').textContent=c.name||'-';
    $('rCode').textContent=c.customer_code||code.toUpperCase();
    $('rPkg').textContent=c.package_name||'Paket Internet IDNET2021';
    $('rCurrentLabel').textContent=labelBulan(curMonth);
    $('rCurrentFee').textContent=money(curBill);
    $('waAdminBtn').href=buildWaLink(c,curBill,totalArrears,curMonth);

    const months=Array.isArray(data.months)?data.months:[];
    if(!months.length){
      $('statusList').innerHTML='<div class="month-row"><span class="month-sub">Belum ada data periode tagihan.</span></div>';
    }else{
      $('statusList').innerHTML=months.map(m=>{
        const isPaid=m.status==='paid';
        const badgeCls=isPaid?'b-paid':'b-unpaid';
        const badgeText=isPaid?'LUNAS':'BELUM BAYAR';
        const subText=isPaid
          ?('Dibayar '+money(m.amount)+(m.payment_date?' • '+esc(m.payment_date):''))
          :('Tagihan '+money(m.amount));
        return '<div class="month-row"><div><div class="month-name">'+esc(labelBulan(m.month))+'</div><div class="month-sub">'+subText+'</div></div><span class="badge '+badgeCls+'">'+badgeText+'</span></div>';
      }).join('');
    }

    const history=Array.isArray(data.payment_history)?data.payment_history:[];
    if(!history.length){
      $('historyList').innerHTML='<div class="hist-item"><span class="hist-meta">Belum ada riwayat pembayaran tercatat.</span></div>';
    }else{
      $('historyList').innerHTML=history.map(h=>{
        const isPaid=(h.status||'paid')!=='unpaid';
        const stBadge=isPaid?'<span class="badge b-paid">LUNAS</span>':'<span class="badge b-unpaid">BELUM BAYAR</span>';
        return '<div class="hist-item"><div><div class="hist-title">'+esc(labelBulan(h.billing_month||String(h.payment_date||'').slice(0,7)))+' • '+esc(h.method||'Cash')+'</div><div class="hist-meta">Tanggal: '+esc(h.payment_date||'-')+(h.notes?' • '+esc(h.notes):'')+'</div></div><div style="text-align:right"><div class="hist-amt">'+money(h.amount)+'</div><div style="margin-top:4px">'+stBadge+'</div></div></div>';
      }).join('');
    }

    $('resultSection').classList.remove('hidden');
  }catch(err){
    $('resultSection').classList.add('hidden');
    $('errBox').textContent=err.message||'Gagal memuat data tagihan.';
    $('errBox').classList.remove('hidden');
  }finally{
    $('lookupBtn').disabled=false;
    $('lookupBtn').textContent='Cek Tagihan';
  }
}

$('lookupForm').addEventListener('submit',e=>{
  e.preventDefault();
  const val=$('custCodeInput').value.trim();
  const url=new URL(location.href);
  if(val)url.searchParams.set('id',val);
  else url.searchParams.delete('id');
  history.replaceState(null,'',url.toString());
  runLookup(val);
});

const qId=new URL(location.href).searchParams.get('id');
if(qId){
  $('custCodeInput').value=qId;
  runLookup(qId);
}
</script>
</body>
</html>`;

function corsHeaders(request){
  const origin=request.headers.get('Origin')||'';
  const allowOrigin=origin==='https://pelanggan.idnet2021.com'||origin==='https://billing.idnet2021.com'
    ? origin
    : 'https://pelanggan.idnet2021.com';
  return {
    'Access-Control-Allow-Origin':allowOrigin,
    'Access-Control-Allow-Methods':'GET, OPTIONS',
    'Access-Control-Allow-Headers':'Content-Type',
    'Vary':'Origin'
  };
}

function json(data,status=200,extraHeaders={}){
  return new Response(JSON.stringify(data),{
    status,
    headers:{'content-type':'application/json;charset=utf-8',...extraHeaders}
  });
}

function normalizeCode(raw){
  return String(raw||'').trim().replace(/\s+/g,'').toUpperCase();
}

function compactCode(raw){
  return normalizeCode(raw).replace(/-/g,'');
}

function monthRange(startYM,endYM){
  if(!startYM||!endYM||startYM>endYM)return endYM?[endYM]:[];
  const [sy,sm]=startYM.split('-').map(Number);
  const [ey,em]=endYM.split('-').map(Number);
  let y=sy,m=sm,guard=0;
  const out=[];
  while((y<ey||(y===ey&&m<=em))&&guard<60){
    out.push(y+'-'+String(m).padStart(2,'0'));
    m++;
    if(m>12){m=1;y++;}
    guard++;
  }
  return out;
}

async function handlePublicAsset(request,url){
  if(request.method!=='GET'&&request.method!=='HEAD')return null;

  if(url.pathname==='/site.webmanifest'||url.pathname==='/manifest.json'){
    return new Response(JSON.stringify(WEB_MANIFEST,null,2),{
      headers:{
        'content-type':'application/manifest+json; charset=utf-8',
        'cache-control':'public, max-age=86400',
        'x-content-type-options':'nosniff'
      }
    });
  }

  if(ICON_ASSET_PATHS.has(url.pathname)){
    const upstream=await fetch(`${GITHUB_ASSET_BASE}${url.pathname}`);
    if(!upstream.ok)return new Response('Not found',{status:404});
    const headers=new Headers();
    if(url.pathname.endsWith('.ico'))headers.set('content-type','image/x-icon');
    else if(url.pathname.endsWith('.png'))headers.set('content-type','image/png');
    headers.set('cache-control','public, max-age=86400');
    headers.set('x-content-type-options':'nosniff');
    return new Response(request.method==='HEAD'?null:upstream.body,{status:200,headers});
  }

  return null;
}

async function handlePortalLookup(db,rawCode,headers){
  const normInput=normalizeCode(rawCode);
  const compInput=compactCode(rawCode);
  if(!compInput)return json({error:'ID pelanggan wajib diisi.'},400,headers);

  const custRes=await db.prepare('SELECT * FROM customers').all();
  const customers=custRes.results||[];
  const matched=customers.find(c=>{
    const eff=normalizeCode(c.customer_code||('IDN-'+String(Number(c.id||0)).padStart(3,'0')));
    return eff===normInput||compactCode(eff)===compInput;
  });

  if(!matched){
    return json({error:'ID pelanggan tidak ditemukan. Periksa kembali ID Anda.'},404,headers);
  }

  const displayCode=String(matched.customer_code||'').trim()||('IDN-'+String(Number(matched.id||0)).padStart(3,'0'));
  const payRes=await db.prepare('SELECT id,amount,payment_date,billing_month,status,method,notes FROM payments WHERE customer_id=? ORDER BY id DESC LIMIT 100').bind(Number(matched.id)).all();
  const pays=payRes.results||[];

  const paidByMonth=new Map();
  let minPayMonth='';
  for(const p of pays){
    const ym=/^\d{4}-\d{2}$/.test(p.billing_month||'')?p.billing_month:String(p.payment_date||'').slice(0,7);
    if(!/^\d{4}-\d{2}$/.test(ym))continue;
    if(!minPayMonth||ym<minPayMonth)minPayMonth=ym;
    if((p.status||'paid')!=='unpaid'&&!paidByMonth.has(ym)){
      paidByMonth.set(ym,{
        amount:Number(p.amount||matched.monthly_fee||0),
        payment_date:p.payment_date||''
      });
    }
  }

  const currentMonth=new Date().toISOString().slice(0,7);
  const startMonth=/^\d{4}-\d{2}$/.test(matched.start_month||'')?matched.start_month:(minPayMonth||currentMonth);
  const range=monthRange(startMonth,currentMonth);
  const effectiveMonths=range.length?range:[currentMonth];

  let totalArrears=0;
  const months=effectiveMonths.slice().reverse().map(ym=>{
    const paidInfo=paidByMonth.get(ym);
    if(paidInfo){
      return {
        month:ym,
        status:'paid',
        amount:paidInfo.amount,
        payment_date:paidInfo.payment_date
      };
    }
    const fee=Number(matched.monthly_fee||0);
    totalArrears+=fee;
    return {
      month:ym,
      status:'unpaid',
      amount:fee,
      payment_date:''
    };
  });

  const paymentHistory=pays.map(p=>({
    id:p.id,
    amount:Number(p.amount||0),
    payment_date:p.payment_date||'',
    billing_month:/^\d{4}-\d{2}$/.test(p.billing_month||'')?p.billing_month:String(p.payment_date||'').slice(0,7),
    status:(p.status||'paid')==='unpaid'?'unpaid':'paid',
    method:p.method||'Cash',
    notes:p.notes||''
  }));

  return json({
    current_month:currentMonth,
    current_bill:Number(matched.monthly_fee||0),
    total_arrears:totalArrears,
    customer:{
      customer_code:displayCode,
      name:matched.name,
      package_name:matched.package_name||'Paket Internet IDNET2021',
      monthly_fee:Number(matched.monthly_fee||0),
      status:matched.status||'active'
    },
    months,
    payment_history:paymentHistory
  },200,headers);
}

export default {
  async fetch(request,env){
    const url=new URL(request.url);
    const cors=corsHeaders(request);

    if(request.method==='OPTIONS'&&url.pathname.startsWith('/api/')){
      return new Response(null,{status:204,headers:cors});
    }

    const assetRes=await handlePublicAsset(request,url);
    if(assetRes)return assetRes;

    if(url.pathname==='/api/portal/lookup'&&request.method==='GET'){
      const db=env.IDNET_DB||env.DB;
      if(!db)return json({error:'Binding database D1 (IDNET_DB / DB) tidak terhubung ke Worker portal.'},500,cors);
      const code=url.searchParams.get('code')||url.searchParams.get('id')||'';
      try{
        return await handlePortalLookup(db,code,cors);
      }catch(e){
        return json({error:String(e?.message||e)},500,cors);
      }
    }

    return new Response(portalHtml,{
      headers:{
        'content-type':'text/html; charset=UTF-8',
        'x-content-type-options':'nosniff',
        'referrer-policy':'same-origin'
      }
    });
  }
};
