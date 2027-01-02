// Tussenstap van de knop in Gmail naar Lacune. Wat na het # staat gaat nooit naar een server en verdwijnt hier meteen uit de adresbalk.
(()=>{const q=new URLSearchParams(location.hash.slice(1)),$=i=>document.getElementById(i),m={o:(q.get('o')||'').slice(0,200),v:(q.get('v')||'').slice(0,80),t:/^[0-9a-f]{10,20}$/.test(q.get('t')||'')?q.get('t'):''};
const zeg=(k,p)=>{$('k').textContent=k;$('p').textContent=p||''};history.replaceState(null,'',location.pathname);
if(!m.o&&!m.t)return zeg('Er is geen mail meegegeven','Open een mail in Gmail en tik daar op Zet in Lacune.');
if(/Android/.test(navigator.userAgent)){const a=$('a');a.href='intent://mail?'+Object.entries(m).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&')+'#Intent;scheme=lacune;package=nl.joerimul.grip;end';a.hidden=false;zeg(m.o||'Zet in Lacune');addEventListener('load',()=>setTimeout(()=>{location.href=a.href},50));return}
// Op de computer: staat Lacune al open, geef het dan daaraan door. Anders openen we hem hier.
m.k=crypto.randomUUID();let klaar=false;const b=new BroadcastChannel('lacune-mail');b.onmessage=e=>{if(e.data?.ok===m.k){klaar=true;zeg('Staat klaar in Lacune','Ga naar het venster van Lacune. Dit tabblad mag dicht.')}};b.postMessage(m);
setTimeout(()=>{if(klaar)return;try{localStorage.setItem('lacune-mail',JSON.stringify({...m,at:Date.now()}))}catch{}location.replace('./')},700)})();
