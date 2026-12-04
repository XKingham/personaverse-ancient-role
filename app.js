"use strict";(()=>{var f={quiz:{quizId:"ancient-role",version:"1.0.0",title:"如果生活在古代，你会是什么身份",theme:"archive-fantasy",dimensions:["craft","strategy","community_care"],dimensionLabels:{craft:"动手实践",strategy:"谋划观察",community_care:"公共关怀"},questions:[{id:"q01",prompt:"一座古城正在筹备节庆，你会先做什么？",options:[{id:"q01_o1",label:"带人把器物、场地和流程安排起来",weights:{craft:1,strategy:.5,community_care:.5}},{id:"q01_o2",label:"先梳理全局，找出最关键的准备步骤",weights:{craft:.5,strategy:1,community_care:.5}},{id:"q01_o3",label:"照看来客和邻里，让每个人都能参与",weights:{craft:.5,strategy:.5,community_care:0}},{id:"q01_o4",label:"去搜集旧故事，为节庆添上来历",weights:{craft:.5,strategy:.5,community_care:.5}}]},{id:"q02",prompt:"旅途中遇到一座陌生集镇，你会？",options:[{id:"q02_o1",label:"观察道路、货物与人流如何连接",weights:{craft:.5,strategy:.5,community_care:1}},{id:"q02_o2",label:"先向当地人打听生活习惯与需要",weights:{craft:0,strategy:.5,community_care:.5}},{id:"q02_o3",label:"沿街寻找碑刻、旧书或地方记忆",weights:{craft:.5,strategy:.5,community_care:.5}},{id:"q02_o4",label:"看看有什么手艺或工具值得学",weights:{craft:.5,strategy:1,community_care:.5}}]},{id:"q03",prompt:"如果要修整一处公共庭院，你想负责？",options:[{id:"q03_o1",label:"听取使用者意见，让庭院适合大家",weights:{craft:.5,strategy:0,community_care:.5}},{id:"q03_o2",label:"整理空间的旧故事和文化线索",weights:{craft:.5,strategy:.5,community_care:.5}},{id:"q03_o3",label:"亲手设计并完成一件实用设施",weights:{craft:1,strategy:.5,community_care:.5}},{id:"q03_o4",label:"安排物资和工序，让计划稳妥落地",weights:{craft:.5,strategy:.5,community_care:1}}]},{id:"q04",prompt:"一封重要书信送到，你会？",options:[{id:"q04_o1",label:"记录来信背景，追溯前因后果",weights:{craft:.5,strategy:.5,community_care:.5}},{id:"q04_o2",label:"先整理信件与相关物件，核对细节",weights:{craft:1,strategy:.5,community_care:.5}},{id:"q04_o3",label:"分析信息，规划下一步行动",weights:{craft:.5,strategy:1,community_care:.5}},{id:"q04_o4",label:"确认消息如何影响身边的人",weights:{craft:.5,strategy:.5,community_care:0}}]},{id:"q05",prompt:"你最欣赏哪种古代日常技艺？",options:[{id:"q05_o1",label:"能把想法做成器物的精巧手艺",weights:{craft:.5,strategy:1,community_care:.5}},{id:"q05_o2",label:"用观察与推演解决难题的本领",weights:{craft:.5,strategy:.5,community_care:1}},{id:"q05_o3",label:"让社区生活更安稳的组织能力",weights:{craft:0,strategy:.5,community_care:.5}},{id:"q05_o4",label:"保留知识、故事和经验的记录方法",weights:{craft:.5,strategy:.5,community_care:.5}}]},{id:"q06",prompt:"同行者遇到困难时，你更自然地？",options:[{id:"q06_o1",label:"评估局面，找到可持续的办法",weights:{craft:.5,strategy:.5,community_care:1}},{id:"q06_o2",label:"问清大家需要什么，一起分担",weights:{craft:.5,strategy:0,community_care:.5}},{id:"q06_o3",label:"记下经过，避免同样问题再次发生",weights:{craft:.5,strategy:.5,community_care:.5}},{id:"q06_o4",label:"动手帮忙，先解决眼前的实际问题",weights:{craft:1,strategy:.5,community_care:.5}}]},{id:"q07",prompt:"一项公共事务需要持续推进，你会？",options:[{id:"q07_o1",label:"邀请受影响的人一起商量",weights:{craft:.5,strategy:.5,community_care:0}},{id:"q07_o2",label:"整理档案，让后来者了解来龙去脉",weights:{craft:.5,strategy:.5,community_care:.5}},{id:"q07_o3",label:"把待办事项分开，逐步完成",weights:{craft:1,strategy:.5,community_care:.5}},{id:"q07_o4",label:"设定阶段目标，提前考虑变化",weights:{craft:.5,strategy:1,community_care:.5}}]},{id:"q08",prompt:"走进一间旧书铺，你会先被什么吸引？",options:[{id:"q08_o1",label:"地图、游记和年代久远的故事",weights:{craft:.5,strategy:.5,community_care:.5}},{id:"q08_o2",label:"修复器具、手作材料和工艺图样",weights:{craft:.5,strategy:1,community_care:.5}},{id:"q08_o3",label:"兵法、历法或治理方法的旧书",weights:{craft:.5,strategy:.5,community_care:1}},{id:"q08_o4",label:"地方人物与互助生活的记录",weights:{craft:0,strategy:.5,community_care:.5}}]},{id:"q09",prompt:"若收到一份空白委任，你希望它代表？",options:[{id:"q09_o1",label:"可以建立一项新的工艺作坊",weights:{craft:1,strategy:.5,community_care:.5}},{id:"q09_o2",label:"能参与长远规划与事务协调",weights:{craft:.5,strategy:.5,community_care:1}},{id:"q09_o3",label:"有机会改善集市或街坊的日常",weights:{craft:.5,strategy:0,community_care:.5}},{id:"q09_o4",label:"负责收集、整理并传承地方记忆",weights:{craft:.5,strategy:.5,community_care:.5}}]},{id:"q10",prompt:"多年之后，人们会怎样记得你的工作？",options:[{id:"q10_o1",label:"让一件复杂的事逐渐有了秩序",weights:{craft:.5,strategy:1,community_care:.5}},{id:"q10_o2",label:"让更多人一起生活得更方便",weights:{craft:.5,strategy:.5,community_care:0}},{id:"q10_o3",label:"保存了一段不该被遗忘的故事",weights:{craft:.5,strategy:.5,community_care:.5}},{id:"q10_o4",label:"留下可继续使用的作品或方法",weights:{craft:1,strategy:.5,community_care:.5}}]}],outcomes:[{id:"craft_high",label:"百工造物者",prototype:{craft:.85,strategy:.5,community_care:.5},freeSummary:`你偏爱把想法变成看得见、用得上的东西。面对复杂任务，你愿意从材料、步骤和反复试作开始。

假如坊里有人请你做一盏灯，你可能先折个纸样，请用灯的人提起来走几步。那条提绳该放在哪儿，往往试过一次就比在纸上争论更清楚。

这是一个原创古风角色原型，不对应真实朝代身份或历史评价。`,posterTheme:"ancient-coral"},{id:"craft_low",label:"筹谋观局者",prototype:{craft:.35,strategy:.5,community_care:.5},freeSummary:`你习惯先看关系与变化，再安排适合的步骤。抽丝剥茧、权衡轻重，会让你在虚构的古代故事里成为可靠的谋划者。

规划之外也留一点即兴空间，有时最好的线索来自现场。`,posterTheme:"ancient-indigo"},{id:"strategy_high",label:"邻里守望者",prototype:{craft:.5,strategy:.85,community_care:.5},freeSummary:`你关注公共生活如何变得更方便、更安心，也愿意听到不同人的需要。你的故事常从一次互助和一段共同建设开始。

照顾大家时也可以分配责任，让善意有长久的支撑。`,posterTheme:"ancient-mint"},{id:"strategy_low",label:"掌故记录者",prototype:{craft:.5,strategy:.35,community_care:.5},freeSummary:`你喜欢搜集、核对与保存线索，能让零散记忆逐渐连成可读的故事。

记录既能回望过去，也能帮助后来的人提出新问题。`,posterTheme:"ancient-violet"},{id:"community_care_high",label:"行路解题人",prototype:{craft:.5,strategy:.5,community_care:.8},freeSummary:`你遇到陌生情境时容易先观察再行动，愿意用实践验证想法。旅途、集市和临时任务都能成为学习的现场。

把经验留下来分享，会让一次解决办法变成更多人的参考。`,posterTheme:"ancient-citrus"},{id:"community_care_low",label:"巧手协作者",prototype:{craft:.5,strategy:.5,community_care:.3},freeSummary:`你喜欢在合作中贡献具体技能，也愿意根据团队需要调整做法。你更像是把不同环节接起来、让计划真正落地的人。

明确自己最想承担的一部分，有助于保持投入和成就感。`,posterTheme:"ancient-ink"}]},description:"如果穿越，会活成什么角色？",edition:"免费在线版",resultArt:{craft_high:"./result-art/craft_high.webp?v=cc56bb8885f36331",craft_low:"./result-art/craft_low.webp?v=4240ca148d3e3948",strategy_high:"./result-art/strategy_high.webp?v=820b28f22848898e",strategy_low:"./result-art/strategy_low.webp?v=23ed3c2c6aca2b48",community_care_high:"./result-art/community_care_high.webp?v=42098ef7f3cf40f0",community_care_low:"./result-art/community_care_low.webp?v=e9bf4d2ef6d2a535"},directoryUrl:"https://xkingham.github.io/personaverse-hub/"};function U(e,t){return e<t?-1:e>t?1:0}function M(e,t,n){return e.reduce((o,a)=>{let c=t[a]-n[a];return o+c*c},0)}function x(e,t){let n=new Set(e.questions.map(s=>s.id)),a=Object.keys(t).filter(s=>!n.has(s));if(a.length)throw new Error(`Unknown question id: ${a.join(", ")}`);let c=e.questions.filter(s=>!(s.id in t));if(c.length)throw new Error(`Missing answers: ${c.map(s=>s.id).join(", ")}`);let i=Object.fromEntries(e.dimensions.map(s=>[s,0])),r={...i},u={...i};for(let s of e.questions){let h=new Set(s.options.map(m=>m.id)),g=s.options.find(m=>m.id===t[s.id]);if(!g||!h.has(t[s.id]))throw new Error(`Invalid option for question ${s.id}`);for(let m of e.dimensions){let y=s.options.map(p=>p.weights[m]);i[m]+=g.weights[m],r[m]+=Math.min(...y),u[m]+=Math.max(...y)}}return Object.fromEntries(e.dimensions.map(s=>{let h=u[s]-r[s];return[s,h===0?.5:Math.min(1,Math.max(0,(i[s]-r[s])/h))]}))}function k(e,t){if(!t.length)throw new Error("At least one outcome is required");let n=Object.keys(e);return t.map(o=>({outcome:o,distance:M(n,e,o.prototype)})).sort((o,a)=>o.distance-a.distance||U(o.outcome.id,a.outcome.id))[0].outcome}var v=e=>Math.round(e*100);function H(e,t){let n=Object.keys(e);return{overall:v(1-Math.sqrt(M(n,e,t)/n.length)),dimensions:n.map(o=>({id:o,answer:v(e[o]),reference:v(t[o]),similarity:v(1-Math.abs(e[o]-t[o]))}))}}function E(e){return e.trim().split(/\r?\n\s*\n/).map(t=>t.trim()).filter(Boolean)}var R={coral:"#edb09c",apricot:"#efc5a1",indigo:"#b6c3e5",ink:"#a6b3be",mint:"#bdd9c5",citrus:"#eed693",violet:"#d4c3e5",mist:"#cbd8dc",ocean:"#a7ccdb",rose:"#e6b8c2"};function q(e){return R[e.split("-").pop()??""]??R.coral}async function z(e,t,n,o=1){if(n)try{await n.decode()}catch{throw new Error("插画加载失败，请刷新页面后再生成海报。")}let a=document.createElement("canvas"),c=1080,i=1350;a.width=Math.round(c*o),a.height=Math.round(i*o);let r=a.getContext("2d");if(!r)throw new Error("此浏览器无法生成海报。");if(r.scale(a.width/c,a.height/i),r.fillStyle="#f5f1e8",r.fillRect(0,0,c,i),r.fillStyle="#202b3b",r.font="600 34px sans-serif",r.fillText("personaverse",88,112),r.font="30px sans-serif",r.fillText(e,88,212,904),r.fillStyle=q(t.posterTheme),n){let m=Math.max(904/n.naturalWidth,525/n.naturalHeight),y=904/m,p=525/m;r.drawImage(n,(n.naturalWidth-y)/2,(n.naturalHeight-p)/2,y,p,88,260,904,525),r.fillRect(88,785,904,16)}else r.beginPath(),r.arc(540,547,237,0,Math.PI*2),r.fill(),r.strokeStyle="#586473",r.lineWidth=3,r.beginPath(),r.ellipse(540,547,309,155,-.42,0,Math.PI*2),r.stroke(),r.fillStyle="#202b3b",r.textAlign="center",r.font="600 116px serif",r.fillText(Array.from(t.label)[0],540,583);r.fillStyle="#202b3b",r.textAlign="center",r.font="600 65px sans-serif",r.fillText(t.label,540,890,904),r.textAlign="left",r.font="32px sans-serif";let u=[],s="";for(let h of E(t.freeSummary)[0]??"")s&&r.measureText(s+h).width>895&&(u.push(s),s=""),s+=h;s&&u.push(s);for(let[h,g]of u.slice(0,5).entries()){let m=h===4&&u.length>5;r.fillText(m?g.slice(0,-1)+"…":g,88,991+h*50)}return r.font="24px sans-serif",r.fillText("仅供娱乐 · 每个人都有很多面",88,1262),a}async function P(e,t,n){let o=await z(e,t,n);return new Promise((a,c)=>{o.toBlob(i=>i?a(i):c(new Error("海报导出失败。")),"image/png")})}var C=`
  <section class="poster-preview" id="poster-preview" aria-labelledby="poster-title" hidden>
    <h2 id="poster-title" tabindex="-1">分享海报</h2>
    <p data-poster-status role="status"></p>
    <img data-poster-image alt="测评结果分享海报" width="1080" height="1350" hidden>
    <div class="poster-actions" data-poster-actions hidden>
      <a class="demo-primary" data-poster-download>下载 PNG</a>
      <button type="button" class="demo-secondary" data-poster-share hidden>分享图片</button>
      <a class="demo-secondary" data-poster-open target="_blank" rel="noopener noreferrer">打开原图</a>
    </div>
  </section>
`;function O(e,t,n,o,a){let c=e.querySelector("[data-poster]"),i=e.querySelector("#poster-preview"),r=i.querySelector("#poster-title"),u=i.querySelector("[data-poster-status]"),s=i.querySelector("[data-poster-image]"),h=i.querySelector("[data-poster-actions]"),g=i.querySelector("[data-poster-download]"),m=i.querySelector("[data-poster-open]"),y=i.querySelector("[data-poster-share]"),p;return c.addEventListener("click",async()=>{if(i.hidden=!1,c.setAttribute("aria-expanded","true"),r.focus(),!p){c.disabled=!0,u.textContent="正在生成海报…";try{let b=await P(n,o,a);if(!i.isConnected)return;if(p=URL.createObjectURL(b),s.src=p,s.hidden=!1,g.href=p,g.download=`personaverse-${t}.png`,m.href=p,h.hidden=!1,u.textContent="可下载 PNG，或长按图片保存。",typeof navigator.canShare=="function"&&typeof navigator.share=="function"){let L=[new File([b],g.download,{type:"image/png"})];navigator.canShare({files:L})&&(y.hidden=!1,y.addEventListener("click",async()=>{try{await navigator.share({files:L})}catch(T){T instanceof DOMException&&T.name==="AbortError"||(u.textContent="暂时无法分享，请下载 PNG 或长按图片保存。")}}))}}catch(b){u.textContent=p?"可下载 PNG，或长按图片保存。":b instanceof Error?b.message:"海报生成失败，请再试一次。"}finally{c.disabled=!1}}}),()=>{p&&URL.revokeObjectURL(p)}}var{quiz:w,description:W,edition:_,resultArt:A,directoryUrl:j}=f,d=(()=>{let e=document.querySelector("#app");if(!e)throw new Error("Demo root element is missing");return e})(),l=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),I=j?`<a class="demo-directory" href="${l(j)}">全部测评 <span aria-hidden="true">↗</span></a>`:"";function S(){let e=q(w.outcomes[0].posterTheme);d.innerHTML=`
    <header class="demo-header">
      <a class="demo-brand" href="./index.html" aria-label="测评首页"><span class="demo-mark" aria-hidden="true">P</span> PersonaVerse</a>
      <div class="demo-header-actions">${I}<span class="demo-badge">${_}</span></div>
    </header>
    <main class="demo-shell quiz-welcome">
      <div class="welcome-copy">
        <p class="welcome-details">${w.questions.length} 道单选题 · 约 2 分钟</p>
        <h1>${l(w.title)}</h1>
        <p class="welcome-description">${l(W)}。</p>
        <button type="button" class="demo-primary welcome-start" data-quiz="${l(w.quizId)}">开始测评 <span aria-hidden="true">→</span></button>
        <p class="welcome-details">无需注册 · 免费查看基础结果</p>
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="welcome-ring"></div>
        <div class="welcome-core" style="background-color:${e}"></div>
      </div>
    </main>
    <footer class="demo-footer">结果仅供娱乐和自我观察。</footer>`,d.querySelector("[data-quiz]").addEventListener("click",()=>$(w))}function $(e,t=0,n={}){let o=e.questions[t];d.innerHTML=`
    <header class="demo-header"><button type="button" class="demo-back" data-home>← 返回测评首页</button><span class="demo-brand">personaverse</span><span class="demo-badge">${_}</span></header>
    <main class="demo-question"><div class="demo-step">${l(e.title)} <span>问题 ${t+1} / ${e.questions.length}</span></div><div class="demo-progress"><span style="width:${Math.round((t+1)/e.questions.length*100)}%"></span></div><div class="demo-eyebrow">QUESTION ${String(t+1).padStart(2,"0")}</div><h1>${l(o.prompt)}</h1><div class="demo-options">${o.options.map((a,c)=>`<button type="button" class="demo-option ${n[o.id]===a.id?"chosen":""}" data-option="${l(a.id)}" aria-pressed="${n[o.id]===a.id}"><span>${String.fromCharCode(65+c)}</span>${l(a.label)}</button>`).join("")}</div><p class="demo-error" role="alert" aria-live="polite"></p><div class="demo-controls"><button type="button" class="demo-secondary" data-prev ${t===0?"disabled":""}>← 上一题</button><button type="button" class="demo-primary" data-next>${t===e.questions.length-1?"查看我的结果":"下一题"} →</button></div><p class="demo-hint">没有标准答案。选那个最像此刻的你就好。</p></main><footer class="demo-footer">${_} · 答案只在当前页面内使用</footer>`,d.querySelectorAll("[data-option]").forEach(a=>a.addEventListener("click",()=>{n[o.id]=a.dataset.option,d.querySelectorAll("[data-option]").forEach(c=>{c.classList.remove("chosen"),c.setAttribute("aria-pressed","false")}),a.classList.add("chosen"),a.setAttribute("aria-pressed","true"),d.querySelector(".demo-error").textContent=""})),d.querySelector("[data-prev]")?.addEventListener("click",()=>{t>0&&$(e,t-1,n)}),d.querySelector("[data-next]")?.addEventListener("click",()=>{if(!n[o.id]){d.querySelector(".demo-error").textContent="先选一个答案，再继续吧。";return}if(t<e.questions.length-1){$(e,t+1,n);return}let a=x(e,n),c=k(a,e.outcomes);B(e,c,a)}),d.querySelector("[data-home]")?.addEventListener("click",S)}function V(e,t,n){return`<section class="match-details" aria-labelledby="match-title">
    <h2 id="match-title">各维度对照</h2>
    <p class="match-note">分数以 100 为满分。${n?"人物原型参考分由本站根据公开事迹设定。":"原型参考分由本站设定。"}</p>
    <table class="match-table" aria-label="作答与匹配原型的各维度分数">
      <thead><tr><th scope="col">维度</th><th scope="col">你的分数</th><th scope="col">原型分数</th><th scope="col">相似度</th></tr></thead>
      <tbody>${t.dimensions.map(({id:o,answer:a,reference:c,similarity:i})=>`<tr>
        <th scope="row">${l(e.dimensionLabels?.[o]??o)}${e.dimensionDescriptions?.[o]?`<small>${l(e.dimensionDescriptions[o])}</small>`:""}</th>
        <td>${a}</td><td>${c}</td><td>${i}%</td>
      </tr>`).join("")}</tbody>
    </table>
    <details class="match-method"><summary>相似度怎么算</summary>
      <p>维度相似度是满分减去该维度的绝对分差。整体相似度是满分减去所有维度分差的均方根，各维度等权。先计算再四舍五入，整体值以百分比显示。</p>
    </details>
  </section>`}function B(e,t,n){let o=q(t.posterTheme),a=Object.hasOwn(A,t.id)?A[t.id]:void 0,c=H(n,t.prototype),i=t.evidence;d.innerHTML=`
    <header class="demo-header">
      <button type="button" class="demo-back" data-home>← 返回测评首页</button>
      <div class="demo-header-actions">${I}<span class="demo-badge">${_}</span></div>
    </header>
    <main class="demo-result" style="--result-tone:${o}">
      <div class="demo-result-row">
        <div class="demo-result-heading">
          <p class="demo-result-kicker">${l(e.title)} · 测评结果</p>
          <h1 tabindex="-1">${l(t.label)}</h1>
          <p class="match-overview"><strong data-overall-match>${c.overall}%</strong><span>整体相似度</span></p>
        </div>
        ${a?`<figure class="demo-result-art" aria-hidden="true">
          <img data-result-art src="${l(a)}" width="768" height="512" alt="">
        </figure>`:""}
        <div class="demo-result-copy">
          <div class="demo-summary">${E(t.freeSummary).map(s=>`<p>${l(s)}</p>`).join("")}</div>
          ${i?`<p class="match-evidence">${l(i.note)} <a href="${l(i.url)}" target="_blank" rel="noopener noreferrer">${l(i.label)} ↗</a></p>`:""}
          <p class="demo-caveat">结果仅供娱乐和自我观察。</p>
          <button type="button" class="demo-primary" data-poster aria-controls="poster-preview" aria-expanded="false">保存或分享海报 ↓</button>
        </div>
      </div>
      ${C}
      ${V(e,c,!!i)}
      
    </main>
    <footer class="demo-footer">${_} · 不会上传你的答案 <span>© 2026 PersonaVerse</span></footer>`;let r=d.querySelector("[data-result-art]"),u=O(d,e.quizId,e.title,t,r);window.scrollTo(0,0),d.querySelector(".demo-result h1")?.focus({preventScroll:!0}),d.querySelector("[data-home]")?.addEventListener("click",()=>{u(),S()})}S();})();
