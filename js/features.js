/* STUDYSPACE v8 — recursos adicionais, sem alterar a paleta original */
(() => {
  const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const baseBlank = window.__studyspaceFeatureInit;
  // Novos campos são adicionados sem descartar dados de versões anteriores.
  state.settings = {...state.settings, language:state.settings.language||'pt-BR', theme:state.settings.theme||'dark', notifications:!!state.settings.notifications};
  state.focusSessions = Array.isArray(state.focusSessions) ? state.focusSessions : [];
  const saveFeature = () => localStorage.setItem((typeof accountStorageKey==='function'?accountStorageKey():'studyspace_v1'), JSON.stringify(state));
  const lang = {
    'en': {'Visão geral':'Overview','Planner de estudos':'Study planner','Calendário':'Calendar','Planilha de notas':'Gradebook','Configurações':'Settings','Study Analytics':'Study Analytics','Modo foco':'Focus mode','Bom estudo':'Study well','Seu progresso':'Your progress','Próximas sessões':'Upcoming sessions','Progresso por matéria':'Progress by subject','Salvar configurações':'Save settings','Idioma da plataforma':'Platform language','Tema visual':'Appearance theme','Escuro (original)':'Dark (original)','Claro':'Light','Automático':'System','Receber lembretes de estudo neste navegador':'Receive study reminders in this browser','Iniciar foco':'Start focus','Pausar':'Pause','Continuar':'Resume','Reiniciar':'Reset','Escolha uma duração e comece sua sessão.':'Choose a duration and start your session.','Dados e evolução':'Data & progress','Últimos 7 dias':'Last 7 days','Tempo de estudo':'Study time','Por matéria':'By subject','Uma distribuição realista dos seus conteúdos ao longo da semana.':'A realistic distribution of your content throughout the week.'},
    'es': {'Visão geral':'Resumen','Planner de estudos':'Planificador de estudio','Calendário':'Calendario','Planilha de notas':'Calificaciones','Configurações':'Configuración','Study Analytics':'Analítica de estudio','Modo foco':'Modo concentración','Bom estudo':'¡A estudiar!','Seu progresso':'Tu progreso','Próximas sessões':'Próximas sesiones','Progresso por matéria':'Progreso por asignatura','Salvar configurações':'Guardar configuración','Idioma da plataforma':'Idioma de la plataforma','Tema visual':'Tema visual','Escuro (original)':'Oscuro (original)','Claro':'Claro','Automático':'Automático','Receber lembretes de estudo neste navegador':'Recibir recordatorios de estudio en este navegador','Iniciar foco':'Iniciar concentración','Pausar':'Pausar','Continuar':'Continuar','Reiniciar':'Reiniciar','Escolha uma duração e comece sua sessão.':'Elige una duración y comienza tu sesión.','Dados e evolução':'Datos y progreso','Últimos 7 dias':'Últimos 7 días','Tempo de estudo':'Tiempo de estudio','Por matéria':'Por asignatura','Uma distribuição realista dos seus conteúdos ao longo da semana.':'Una distribución realista de tus contenidos durante la semana.'}
  };
  let currentLang = state.settings.language;
  const originalTexts = new WeakMap();
  function applyLanguage(){
    currentLang=state.settings.language||'pt-BR'; const dict=lang[currentLang];
    if(!dict){document.documentElement.lang='pt-BR';return}
    document.documentElement.lang=currentLang;
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
    while(n=walker.nextNode()){if(!originalTexts.has(n))originalTexts.set(n,n.nodeValue);const original=originalTexts.get(n).trim();if(dict[original])n.nodeValue=n.nodeValue.replace(original,dict[original]);}
    const crumb=$('#pageCrumb'); if(crumb&&dict[crumb.textContent])crumb.textContent=dict[crumb.textContent];
  }
  const languageObserver=new MutationObserver(()=>{if(currentLang!=='pt-BR')applyLanguage()});
  languageObserver.observe(document.body,{subtree:true,childList:true});
  function applyTheme(){let theme=state.settings.theme||'dark';if(theme==='system')theme=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=theme;}
  function formatMins(m){return m>=60?`${Math.floor(m/60)}h ${m%60?m%60+'min':''}`:`${m} min`}
  function completedMinutes(){return state.sessions.filter(s=>s.status==='done').reduce((a,s)=>a+(Number(s.minutes)||0),0)+state.focusSessions.reduce((a,s)=>a+(Number(s.minutes)||0),0)}
  function renderSmartInsight(){const pending=state.contents.filter(c=>c.status!=='done');const overdue=pending.filter(c=>c.deadline&&c.deadline<todayISO()).sort((a,b)=>a.deadline.localeCompare(b.deadline));const hardest=pending.filter(c=>c.difficulty==='hard').sort((a,b)=>({high:0,medium:1,low:2}[a.priority]-{high:0,medium:1,low:2}[b.priority]));const today=state.sessions.filter(s=>s.date===todayISO()&&s.status!=='done');const target=$('#smartInsightText');if(!target)return;let msg='Cadastre conteúdos e sua disponibilidade para receber uma recomendação de estudos.';if(overdue.length)msg=`Você tem ${overdue.length} conteúdo(s) com prazo vencido. Comece por “${overdue[0].name}” e reorganize o planner.`;else if(today.length)msg=`Você tem ${today.length} sessão(ões) pendente(s) para hoje. Reserve um bloco de foco para concluir a primeira.`;else if(hardest.length)msg=`Priorize “${hardest[0].name}” (${subjectName(hardest[0].subjectId)}): é um conteúdo difícil e ainda está pendente.`;else if(pending.length)msg=`Seu próximo passo é estudar “${pending[0].name}”. Gere ou revise seu planejamento para manter a consistência.`;else if(state.contents.length)msg='Todos os conteúdos cadastrados estão concluídos. Excelente organização!';target.textContent=msg;}
  function renderAnalytics(){
    const done=state.sessions.filter(s=>s.status==='done').length+state.focusSessions.length;
    const mins=completedMinutes(); const contents=state.contents;
    const cards=[['Tempo estudado',formatMins(mins),'◷','Sessões concluídas'],['Sessões concluídas',done,'✓','Planner + modo foco'],['Conteúdos concluídos',contents.filter(c=>c.status==='done').length,'▤',`${contents.length?Math.round(contents.filter(c=>c.status==='done').length/contents.length*100):0}% do total`],['Matérias ativas',new Set(contents.map(c=>c.subjectId)).size,'⌁','Com conteúdos cadastrados']];
    $('#analyticsStats').innerHTML=cards.map(c=>`<div class="stat-card"><div class="stat-top"><span>${c[0]}</span><span class="stat-icon">${c[2]}</span></div><div class="stat-value">${c[1]}</div><div class="stat-foot">${c[3]}</div></div>`).join('');
    const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));const iso=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;const m=state.sessions.filter(s=>s.status==='done'&&s.date===iso).reduce((a,s)=>a+s.minutes,0)+state.focusSessions.filter(s=>s.date===iso).reduce((a,s)=>a+s.minutes,0);return {label:d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.',''),m}});
    const max=Math.max(60,...days.map(x=>x.m));$('#weeklyStudyChart').innerHTML=days.map(x=>`<div class="analytics-bar"><div class="analytics-bar-value">${x.m?formatMins(x.m):'—'}</div><div class="analytics-bar-track"><span style="height:${Math.max(3,x.m/max*100)}%"></span></div><small>${x.label}</small></div>`).join('');
    const rows=state.subjects.map(sub=>{const items=contents.filter(c=>c.subjectId===sub.id);const minutes=state.sessions.filter(s=>s.status==='done'&&items.some(c=>c.id===s.contentId)).reduce((a,s)=>a+s.minutes,0);return {name:sub.name,items,minutes}}).filter(x=>x.items.length).sort((a,b)=>b.minutes-a.minutes);
    $('#analyticsSubjects').innerHTML=rows.length?rows.map(x=>`<div class="subject-row"><span>${x.name}</span><div class="mini-track"><span style="width:${x.items.length?x.items.filter(c=>c.status==='done').length/x.items.length*100:0}%"></span></div><strong>${formatMins(x.minutes)}</strong></div>`).join(''):'<div class="empty-state">Cadastre conteúdos e conclua sessões para gerar seus indicadores.</div>';
  }
  let focusDuration=25*60, focusRemaining=focusDuration, focusInterval=null, focusRunning=false;
  function clock(){const m=Math.floor(focusRemaining/60),s=focusRemaining%60;$('#focusClock').textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}
  function stopFocus(){clearInterval(focusInterval);focusInterval=null;focusRunning=false;$('#focusStart').textContent='Continuar'}
  function completeFocus(){stopFocus();const minutes=Math.round(focusDuration/60);state.focusSessions.push({id:'focus-'+Date.now(),date:(()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`})(),minutes});saveFeature();$('#focusStatus').textContent='Sessão concluída! Excelente trabalho.';$('#focusStart').textContent='Iniciar foco';renderAnalytics();if(state.settings.notifications&&'Notification'in window&&Notification.permission==='granted')new Notification('STUDYSPACE',{body:`Você concluiu ${minutes} minutos de foco.`});}
  $('#focusStart').addEventListener('click',()=>{if(focusRunning){stopFocus();$('#focusStatus').textContent='Sessão pausada.';return}if(focusRemaining<=0)focusRemaining=focusDuration;focusRunning=true;$('#focusStart').textContent='Pausar';$('#focusStatus').textContent='Mantenha o foco. Você consegue!';focusInterval=setInterval(()=>{focusRemaining--;clock();if(focusRemaining<=0)completeFocus()},1000)});
  $('#focusReset').addEventListener('click',()=>{stopFocus();focusRemaining=focusDuration;clock();$('#focusStart').textContent='Iniciar foco';$('#focusStatus').textContent='Cronômetro reiniciado.'});
  $$('[data-focus-min]').forEach(b=>b.addEventListener('click',()=>{stopFocus();focusDuration=Number(b.dataset.focusMin)*60;focusRemaining=focusDuration;clock();$('#focusStart').textContent='Iniciar foco';$('#focusStatus').textContent=`Sessão de ${b.dataset.focusMin} minutos selecionada.`}));
  $('#languageSelect').value=state.settings.language;$('#themeSelect').value=state.settings.theme;$('#notificationsEnabled').checked=state.settings.notifications;
  $('#languageSelect').addEventListener('change',e=>{state.settings.language=e.target.value;saveFeature();location.reload()});
  $('#themeSelect').addEventListener('change',e=>{state.settings.theme=e.target.value;saveFeature();applyTheme()});
  $('#notificationsEnabled').addEventListener('change',async e=>{if(e.target.checked){if(!('Notification'in window)){e.target.checked=false;toast('Este navegador não oferece notificações.');return}const permission=await Notification.requestPermission();if(permission!=='granted'){e.target.checked=false;toast('Permissão de notificações não concedida.');return}}state.settings.notifications=e.target.checked;saveFeature();toast(e.target.checked?'Lembretes ativados neste navegador.':'Lembretes desativados.')});
  // A navegação adicional usa o mesmo mecanismo já existente no aplicativo.

  const oldSetView=window.setView;
  // O código original declara setView no escopo global clássico; os links são tratados pelo listener acima.
  const origNav=$$('.nav-item[data-view]');origNav.forEach(b=>{if(['analytics','focus'].includes(b.dataset.view))b.addEventListener('click',()=>{if(b.dataset.view==='analytics')renderAnalytics()})});
  const navTitles={analytics:'Study Analytics',focus:'Modo foco'};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b&&navTitles[b.dataset.view])setTimeout(()=>{$('#pageCrumb').textContent=navTitles[b.dataset.view];if(b.dataset.view==='analytics')renderAnalytics()},0)});
  const originalRenderAll=window.renderAll;
  // Atualiza os indicadores sempre que sessões ou conteúdos mudarem.
  document.addEventListener('change',e=>{if(e.target.matches('[data-content-status]'))setTimeout(renderAnalytics,0)});
  document.addEventListener('click',e=>{if(e.target.closest('[data-session-toggle]'))setTimeout(renderAnalytics,0)});
  window.refreshStudyAnalytics=()=>{renderAnalytics();renderSmartInsight()};
  applyTheme();applyLanguage();
  renderAnalytics();renderSmartInsight();clock();
  document.addEventListener('click',e=>{if(e.target.closest('[data-session-toggle]'))setTimeout(renderSmartInsight,0)});
  document.addEventListener('change',e=>{if(e.target.matches('[data-content-status]'))setTimeout(renderSmartInsight,0)});
  if(state.settings.notifications&&'Notification'in window&&Notification.permission==='granted'){const due=state.sessions.filter(s=>s.date===todayISO()&&s.status!=='done');const key='studyspace-reminder-'+activeAccountEmail+'-'+todayISO();if(due.length&&!localStorage.getItem(key)){new Notification('STUDYSPACE',{body:`Você tem ${due.length} sessão(ões) de estudo planejadas para hoje.`});localStorage.setItem(key,'1')}}
})();
