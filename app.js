// Built by @frenkiofficial — https://github.com/frenkiofficial
let E_events = JSON.parse(JSON.stringify(EVENT_DATA.events));
let E_att = JSON.parse(JSON.stringify(EVENT_DATA.attendees));
let E_filter="All", E_query="", E_sel="EV-01", E_seq=1009;
const E_money=n=>"$"+n.toFixed(2);
const E_left=e=>e.capacity-e.sold;
const E_status=e=>E_left(e)===0?"Sold out":E_left(e)<=10?"Almost full":"On sale";
const E_colors={"On sale":"#e6f4ea;color:#137333","Almost full":"#fef7e0;color:#b06000","Sold out":"#fce8e6;color:#b3261e"};
function E_render(){
  document.getElementById("statEvents").textContent=E_events.length;
  document.getElementById("statSold").textContent=E_events.reduce((s,e)=>s+e.sold,0);
  document.getElementById("statRevenue").textContent=E_money(E_events.reduce((s,e)=>s+e.sold*e.price,0));
  document.getElementById("statChecked").textContent=E_att.filter(a=>a.checked).length;
  const filters=["All","On sale","Almost full","Sold out"];
  document.getElementById("filters").innerHTML=filters.map(f=>`<button data-f="${f}" class="${f===E_filter?"active":""}">${f}</button>`).join("");
  document.querySelectorAll("#filters button").forEach(b=>b.onclick=()=>{E_filter=b.dataset.f;E_render();});
  const shown=E_events.filter(e=>(E_filter==="All"||E_status(e)===E_filter)&&(e.name+" "+e.venue+" "+e.id).toLowerCase().includes(E_query));
  document.getElementById("countLine").textContent=`Showing ${shown.length} of ${E_events.length} events`;
  document.getElementById("list").innerHTML=shown.map(e=>`<article class="row ${e.id===E_sel?"sel":""}" data-id="${e.id}"><div><b>${e.name}</b><small>${e.date} · ${e.venue} · ${e.sold}/${e.capacity} sold · ${E_left(e)} left · ${E_money(e.price)}</small></div><span class="badge" style="background:${E_colors[E_status(e)]}">${E_status(e)}</span></article>`).join("")||"<p>No events match.</p>";
  document.querySelectorAll(".row").forEach(r=>r.onclick=()=>{E_sel=r.dataset.id;E_render();});
  const ev=E_events.find(e=>e.id===E_sel)||E_events[0];
  const pct=Math.round(ev.sold/ev.capacity*100);
  const guests=E_att.filter(a=>a.event===ev.id);
  document.getElementById("detail").innerHTML=`<h2>${ev.name}</h2><p>${ev.date} · ${ev.venue}</p>
   <div class="bar"><i style="width:${pct}%"></i></div><p>${pct}% sold</p>
   <div class="kv"><span>Tickets sold</span><b>${ev.sold} / ${ev.capacity}</b></div>
   <div class="kv"><span>Tickets left</span><b>${E_left(ev)}</b></div>
   <div class="kv"><span>Ticket price</span><b>${E_money(ev.price)}</b></div>
   <div class="kv"><span>Revenue</span><b>${E_money(ev.sold*ev.price)}</b></div>
   <h3>Sample attendees</h3>
   ${guests.length?guests.map(a=>`<div class="kv"><span>${a.name} · ${a.type} · ${a.ticket}</span><b>${a.checked?"Checked in ✓":`<button data-check="${a.ticket}">Check in</button>`}</b></div>`).join(""):"<p>No sample attendees for this event yet.</p>"}
   <div class="actions">${E_left(ev)>0?`<button class="primary" id="sellBtn">Sell 1 sample ticket</button>`:"<b>Sold out — no tickets left.</b>"}</div><p id="note"></p>`;
  document.querySelectorAll("[data-check]").forEach(b=>b.onclick=()=>{const a=E_att.find(x=>x.ticket===b.dataset.check);a.checked=true;E_render();});
  const sb=document.getElementById("sellBtn"); if(sb) sb.onclick=()=>{ev.sold+=1;E_att.push({ticket:"T-"+(E_seq++),name:"Walk-in Guest",event:ev.id,type:"General",checked:false});E_render();document.getElementById("note").textContent="Ticket sold. "+E_left(ev)+" left.";};
}
document.getElementById("search").addEventListener("input",e=>{E_query=e.target.value.toLowerCase();E_render();});
document.getElementById("sampleBtn").onclick=()=>{const ev=E_events.find(e=>E_left(e)>0);if(ev){E_sel=ev.id;ev.sold+=1;E_att.push({ticket:"T-"+(E_seq++),name:"Walk-in Guest",event:ev.id,type:"General",checked:false});}E_render();};
document.getElementById("resetBtn").onclick=()=>{E_events=JSON.parse(JSON.stringify(EVENT_DATA.events));E_att=JSON.parse(JSON.stringify(EVENT_DATA.attendees));E_filter="All";E_query="";E_seq=1009;document.getElementById("search").value="";E_sel="EV-01";E_render();};
E_render();
