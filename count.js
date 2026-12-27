/* Visit counting for the Hub and the Detox book. Only the fixed labels in this file are sent. Nothing typed in a form is read. */
(()=>{
const T=window.COUNT_TEST;if(!T&&!/^(www\.)?mayaresahub\.com$/.test(location.hostname))return;
/* the owner's switch: open mayaresahub.com/?count=off once on a device to leave it out, ?count=on to count it again */
const sw=(new URLSearchParams(location.search).get('count')||'').toLowerCase();let mine=false;
try{if(sw==='off')localStorage.setItem('mh-nocount','1');if(sw==='on')localStorage.removeItem('mh-nocount');mine=localStorage.getItem('mh-nocount')==='1'}catch{}
if(sw==='off'||sw==='on'){const b=document.createElement('div');b.setAttribute('role','status');b.textContent=sw==='on'?'Visits from this browser are being counted again.':mine?'Done. Visits from this browser are no longer counted.':'This browser could not save the setting. Try a normal window, not a private one.';b.style.cssText='position:fixed;z-index:9999;left:16px;right:16px;top:16px;max-width:420px;margin:auto;padding:14px 18px;border-radius:14px;background:#fff;color:#10261f;font:700 16px/1.35 system-ui,sans-serif;text-align:center;box-shadow:0 8px 30px #0008';document.body.append(b);setTimeout(()=>b.remove(),7000)}
if(mine)return;
if(navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
const book=/^\/detox\b/.test(location.pathname),h0=location.hash.slice(1).toLowerCase(),q=[];let go=false,first=true;
const f=document.createElement('iframe');f.src='/count.html';f.title='Visit counter';f.tabIndex=-1;f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;left:-9px;top:-9px;width:1px;height:1px;border:0;opacity:0;pointer-events:none';
const post=m=>f.contentWindow.postMessage(m,location.origin),say=(n,o)=>{const m={n,...o};go?post(m):q.push(m)};
addEventListener('message',e=>{if(e.source===f.contentWindow&&e.origin===location.origin&&e.data==='count-ready'){go=true;q.splice(0).forEach(post)}});
const NM={cover:'Cover',clean:'Clean Up The Past',seasons:'Cleanse in Season','the-detox':'The Mayaresa Detox','six-bottles':'Your six bottles',before:'Before you begin','new-year':'New Year Reset',spring:'Spring or Easter Cleanse','mid-year':'Mid-Year Reset','pre-holiday':'Pre-Holiday Cleanse','both-days':'Your two days','day-1':'Day 1','day-2':'Day 2',soup:'The soup','soup-steps':'Making the soup',after:'Now, nourish',contact:'Talk to Mayaresa',back:'Back cover'};
const done={},seen={},view=(path,title)=>{if(seen[path])return;seen[path]=1;const o={path,title};if(first){first=false;
  if(book&&(h0==='us'||h0==='gh')){o.src='qr-card-'+(h0==='us'?'us':'ghana');o.med='print'}
  try{const r=new URL(document.referrer);if(r.host!==location.host)o.ref=r.origin+'/'}catch{}}say('page_view',o)};
let now='cover';window.bookPage=id=>{if(!NM[id])return;now=id;view('detox/'+(id==='cover'?'':id),'Detox book: '+NM[id])};
if(!book)view('','Mayaresa Hub');
const wa=a=>/whatsapp\.com|wa\.me/.test(a.getAttribute('href')||''),land=v=>say(v==='gh'?'shop_ghana':'shop_us');
const SEC={'mayaresa-id':'Mayaresa ID',detox:'Detox',wholefood:'Wholefood',fonio:'Fonio'},ITEM=/^[a-z0-9_-]{1,24}$/i;
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('a,button');if(!t)return;const d=t.dataset,at=book?'Detox book: '+NM[now]:'Hub';
 if(t.id==='send'||t.id==='sSend'||t.id==='sendBtn'){if(!e.defaultPrevented&&!done[t.id]&&(done[t.id]=1))say(t.id==='sendBtn'?'order_sent':'season_request_sent',{where:at});return}
 if(d.join||d.season||d.sjoin)return say('season_form_open',{where:at});
 if(d.l||d.reg)return land(d.l||d.reg);
 if(t.tagName==='A'&&wa(t))return say('ask_mayaresa',{where:at});
 if(/Guide[\w-]*\.pdf/.test(t.getAttribute('href')||''))return say('guide_open',{where:at});
 if(t.classList.contains('bookgo'))return say('book_open',{where:at});
 if(book)return;
 if(d.inc&&ITEM.test(d.inc))return say('add_to_cart',{item:d.inc,name:PR[d.inc]});
 if(d.info&&ITEM.test(d.info))return say('view_item',{item:d.info,name:PR[d.info]});
 if(t.id==='cartw')return t.getAttribute('aria-expanded')==='true'&&say('shop_open',{where:'Hub'});
 if(t.id==='cart')return say('basket_open',{where:'Hub'});
 if(t.id==='atvPlay')return say('video_play',{where:'How to use ACRES Nano'});
 if(t.classList.contains('fbtn')){const s=t.closest('section,[id]')||{};if(t.getAttribute('aria-expanded')==='true')say('section_open',{where:SEC[s.id]||'Hub section'})}
});
const PR={mid:'Mayaresa ID',detox:'Mayaresa Detox kit',rtre:'Arterial Cleansing Protocol',bitters:'Old World Bitters',acres:'ACRES Nano 5 capsules',acres1:'ACRES Nano 1 Acre pack',acresg:'ACRES Nano Garden pack',fonio:'Fonio 50 lb',fonio5:'DIM Fonio 5 kg',men:'Mens Wholefood',women:'Womens Wholefood',kids:'Kids Wholefood'};
const add=()=>document.body.append(f);document.readyState==='complete'?add():addEventListener('load',add);
})();
