/* Herramientas gratuitas: ventana, Calculadora RPE y Test ¿Eres gordiflaco?
   Este archivo se publica en la página pública Y en el área de alumnos. */
window.T = (()=>{
const round = (x, step=2.5) => Math.round(x/step)*step;
const fmt = x => (Math.round(x*10)/10).toLocaleString("es");

/* ---------- Ventana ---------- */
const dlg = document.createElement("dialog");
dlg.id = "dlg";
dlg.innerHTML = `<div class="sheet"><div class="sheet-head"><h2 id="dlg-title"></h2><button class="close" id="dlg-close" aria-label="Cerrar">✕</button></div><div class="sheet-body" id="dlg-body"></div></div>`;
document.body.append(dlg);
const body = dlg.querySelector("#dlg-body");
function openDialog(title, html, after){
  dlg.querySelector("#dlg-title").textContent = title; body.innerHTML = html;
  if(!dlg.open) dlg.showModal(); after && after(body);
}
dlg.querySelector("#dlg-close").onclick = ()=>dlg.close();
dlg.addEventListener("click", e=>{ if(e.target===dlg) dlg.close(); });
dlg.addEventListener("close", ()=>{ body.innerHTML=""; });

/* ---------- Tabla RPE (Tuchscherer / RTS) ---------- */
const RPE_PCT = [100,97.8,95.5,93.9,92.2,90.7,89.2,87.8,86.3,85.0,83.7,82.4,81.1,79.9,78.6,77.4,76.2,75.1,73.9,72.3,70.7,69.4,68.0,66.7,65.3,64.0,62.6,61.3,59.9];
function pctFor(reps,rpe){
  const e = reps + (10-rpe); const i = (e-1)*2;
  if(i<0) return 100; if(i>=RPE_PCT.length-1) return RPE_PCT[RPE_PCT.length-1];
  const lo=Math.floor(i), f=i-lo; return RPE_PCT[lo]+(RPE_PCT[lo+1]-RPE_PCT[lo])*f;
}
const rpeOpts = (sel)=>[10,9.5,9,8.5,8,7.5,7,6.5,6].map(r=>`<option value="${r}" ${r==sel?"selected":""}>RPE ${r} · RIR ${10-r}</option>`).join("");

function toolRPE(){
  openDialog("Calculadora RPE / RIR", `
    <p style="color:var(--muted);font-size:14px;margin-bottom:16px">Introduce una serie que hayas hecho hoy (tu "top set") y la serie que quieres hacer después.</p>
    <div class="q-group" style="margin-top:0">Serie realizada</div>
    <div class="form">
      <div class="field"><label>Carga (kg)</label><input id="w" type="number" inputmode="decimal" value="100" min="0" step="0.5"></div>
      <div class="field"><label>Repeticiones</label><input id="r" type="number" value="5" min="1" max="12"></div>
      <div class="field"><label>Esfuerzo</label><select id="p">${rpeOpts(8)}</select></div>
    </div>
    <div class="q-group">Serie objetivo</div>
    <div class="form">
      <div class="field"><label>Repeticiones</label><input id="r2" type="number" value="8" min="1" max="12"></div>
      <div class="field"><label>Esfuerzo</label><select id="p2">${rpeOpts(7)}</select></div>
      <div class="field"><label>Redondeo</label><select id="step"><option value="2.5">2,5 kg</option><option value="1">1 kg</option><option value="5">5 kg</option></select></div>
    </div>
    <div class="result" id="out"></div>
    <p class="hint">Basado en la tabla RPE de Tuchscherer (RTS), donde RPE 10 = sin repeticiones en reserva, RPE 8 = 2 en reserva. Es más precisa en rangos de 1–8 repeticiones y con experiencia calibrando el esfuerzo (Helms et al., 2016; Zourdos et al., 2016).</p>`,
    b=>{
      const calc=()=>{
        const w=+b.querySelector("#w").value, r=+b.querySelector("#r").value, p=+b.querySelector("#p").value;
        const r2=+b.querySelector("#r2").value, p2=+b.querySelector("#p2").value, st=+b.querySelector("#step").value;
        if(!(w>0&&r>0&&r2>0)){ b.querySelector("#out").innerHTML=""; return; }
        const e1 = w/(pctFor(r,p)/100), pc2 = pctFor(r2,p2), load = round(e1*pc2/100, st);
        b.querySelector("#out").innerHTML=`
          <div class="r"><div class="k">1RM estimado hoy</div><div class="v">${fmt(e1)}<small> kg</small></div></div>
          <div class="r main"><div class="k">Carga para ${r2} reps @ RPE ${p2}</div><div class="v">${fmt(load)}<small> kg</small></div></div>
          <div class="r"><div class="k">Intensidad relativa</div><div class="v">${fmt(pc2)}<small> %</small></div></div>`;
      };
      b.querySelectorAll("input,select").forEach(i=>i.oninput=calc); calc();
    });
}

/* ---------- 1RM ---------- */

/* ---------- Test ¿Eres gordiflaco? ---------- */
const TEST_Q = [
  ["clothes","Con ropa, ¿la gente te ve delgado o 'normal'?"],
  ["belly","Sin camiseta, ¿tienes barriga o 'rollitos' aunque tus brazos y pecho se ven delgados?"],
  ["push","¿Te cuesta hacer 10 flexiones seguidas bien hechas?"],
  ["noprog","¿Entrenas sin un plan de progresión (o directamente no entrenas fuerza)?"],
  ["diets","¿Has hecho dietas estrictas o mucho cardio para 'definir' sin ver cambios?"]
];
let testCTA = null; // la página puede poner aquí una función que devuelva el HTML del botón final
function toolTest(){
  const ans = {};
  openDialog("Test: ¿Eres gordiflaco?", `
    <p style="color:var(--muted);font-size:14px">1 minuto. Necesitas una cinta métrica para la cintura (a la altura del ombligo, sin apretar).</p>
    <div class="form" style="margin-top:14px">
      <div class="field"><label for="t-h">Altura (cm)</label><input id="t-h" type="number" inputmode="decimal" placeholder="Ej: 172"></div>
      <div class="field"><label for="t-w">Peso (kg)</label><input id="t-w" type="number" inputmode="decimal" placeholder="Ej: 68"></div>
      <div class="field"><label for="t-c">Cintura (cm)</label><input id="t-c" type="number" inputmode="decimal" placeholder="Ej: 88"></div>
    </div>
    ${TEST_Q.map(([k,t])=>`<div class="q"><p>${t}</p><div class="yn" data-k="${k}"><button data-v="1">Sí</button><button data-v="0">No</button></div></div>`).join("")}
    <div id="t-out"></div>
    <p class="disclaimer">Test orientativo. Usa el índice cintura/altura (un valor de 0,5 o más se asocia a más grasa abdominal; Ashwell et al., 2012) y el IMC junto a tus respuestas. No es un diagnóstico médico.</p>`,
  b=>{
    const calc=()=>{
      const h=+b.querySelector("#t-h").value, w=+b.querySelector("#t-w").value, c=+b.querySelector("#t-c").value;
      const n=Object.keys(ans).length, out=b.querySelector("#t-out");
      if(!(h>100&&w>30&&c>40) || n<TEST_Q.length){ out.innerHTML = `<div class="alert blue"><b>Completa tus medidas y las ${TEST_Q.length} preguntas</b>Te faltan ${(!(h>100&&w>30&&c>40)?"las medidas":"")}${(!(h>100&&w>30&&c>40)&&n<TEST_Q.length)?" y ":""}${n<TEST_Q.length?(TEST_Q.length-n)+" respuesta(s)":""}.</div>`; return; }
      const bmi=w/((h/100)**2), whtr=c/h, yes=Object.values(ans).reduce((a,v)=>a+v,0);
      let pts=yes + (whtr>=0.5?2:whtr>=0.47?1:0);
      let cls,tit,txt,res;
      if(bmi>=27.5){ cls="amber"; res="Más que gordiflaco, tu prioridad es perder grasa"; tit="🎯 "+res; txt="Tu IMC está por encima del rango normal. La buena noticia: el entrenamiento de fuerza también es la base para cambiar tu físico. La diferencia es que tu plan pondrá más foco en perder grasa mientras ganas fuerza."; }
      else if(bmi<18.5 && whtr<0.47){ cls="blue"; res="Más que gordiflaco, eres delgado"; tit="🎯 "+res; txt="Tu peso está por debajo del rango normal y tu cintura es baja. Tu objetivo principal es ganar músculo y fuerza: entrenar con progresión y comer lo suficiente para crecer."; }
      else if(pts>=5){ cls="red"; res="Perfil gordiflaco muy probable"; tit="🐻 "+res; txt="Tu peso es normal, pero tu cintura y tus respuestas apuntan a poco músculo y grasa acumulada en el abdomen. Es justo el perfil con el que trabajo: entrenamiento de fuerza progresivo para ganar músculo y perder grasa a la vez, sin dietas extremas."; }
      else if(pts>=3){ cls="amber"; res="Tienes rasgos de gordiflaco"; tit="⚠️ "+res; txt="Hay varias señales: con un buen plan de fuerza notarías cambios rápido. Ahora es el mejor momento para empezar, antes de que se acentúe."; }
      else { cls="green"; res="No pareces gordiflaco"; tit="✅ "+res; txt="Tus medidas y respuestas no encajan con el perfil. Si quieres ganar más músculo o fuerza, un plan bien programado te ayudará a seguir progresando."; }
      out.innerHTML = `<div class="result">
          <div class="r"><div class="k">Índice cintura/altura</div><div class="v">${(Math.round(whtr*100)/100).toLocaleString("es")}<small> ${whtr>=0.5?"alto":"ok"}</small></div></div>
          <div class="r"><div class="k">IMC</div><div class="v">${fmt(bmi)}<small> kg/m²</small></div></div>
          <div class="r main"><div class="k">Puntuación gordiflaco</div><div class="v">${pts}<small> / 7</small></div></div>
        </div>
        <div class="alert ${cls}"><b>${tit}</b>${txt}</div>
        ${testCTA ? testCTA(res) : ""}`;
    };
    b.querySelectorAll(".yn").forEach(g=>g.querySelectorAll("button").forEach(btn=>btn.onclick=()=>{
      ans[g.dataset.k]=+btn.dataset.v;
      g.querySelectorAll("button").forEach(x=>x.className="");
      btn.className = btn.dataset.v==="1"?"on-yes":"on-no"; calc();
    }));
    b.querySelectorAll("input").forEach(i=>i.oninput=calc); calc();
  });
}

return { round, fmt, openDialog, dlg, pctFor, rpeOpts, toolRPE, toolTest, setTestCTA(f){ testCTA=f; } };
})();
