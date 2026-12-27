// Northstar | Developed by Sultan Aljobran
// SPDX-FileCopyrightText: 2026 Sultan Aljobran
// All rights reserved.
'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const money = n => Number(n).toFixed(2);
  const actions = (act, label, style='', extra='') => `<button type="button" data-act="${act}" class="${style}" ${extra}>${label}</button>`;
  const glyphs = {
    overview:'M3 3h7v8H3zM14 3h7v5h-7zM3 15h7v6H3zM14 12h7v9h-7z',
    batch:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
    queue:'M4 5h.5M9 5h12M4 12h.5M9 12h12M4 19h.5M9 19h12',
    work:'M5 2h10l5 5v15H5zM9 11h7M9 16h4',
    erp:'M3 7h17l-5-5M21 17H4l5 5',
    tick:'M3 12l6 6L21 5', warning:'M2 21L12 3l10 18zM12 10v5M12 18v.2',
    copy:'M9 9h12v13H9zM6 16H3V2h12v4',
    eye:'M2 12Q12-3 22 12Q12 27 2 12zM16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
    glass:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6',
    menu:'M2 6h20M2 12h20M2 18h20',close:'M4 4l16 16M4 20L20 4',
    replay:'M4 6v6h6M4 12a8 8 0 1 1 2 6'
  };
  function icon(name,size=22) {
    if(name==='intake')return '<img src="media/intake.svg" alt="">';
    return `<svg class="glyph" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[name]}"/></svg>`;
  }
  const sections={overview:'Overview',batch:'Invoice batches',intake:'Document intake',queue:'Processing queue',work:'Invoice work',erp:'ERP delivery'};
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const main=$('#main'), panel=$('#panel'), navigation=$('#navigation');
  const tabs=['All','Matched','Exceptions','Unreviewed','Reviewed'];
  let batch=examples[0],screen='batch',count=2,pending=false,filter=0,term='',result='',sort='',timer;
  let current=0,chosen=0,checked=new Set(),reviewed=new Set(),returnTo=null,paused=false;
  const batchName=b=>`${b.name} · ${b.files.length} file${b.files.length===1?'':'s'}`;
  const stateRow=i=>batch.repeat?'Duplicate detected':batch.files[i].status;
  const preliminary=i=>i<count && stateRow(i)==='Matched';
  const announce=t=>{$('#message').textContent=t};
  function rail(compact=false) {
    const wave=Array.from({length:21},(_,i)=>`<path d="M-10 ${40+i*6} C75 ${56+i*9} 149 ${246-i*4} 254 ${18+i*2}"/>`).join('');
    const links=Object.entries(sections).map(([k,n])=>actions('go-'+k,icon(k)+n,'',screen===k?'aria-current="page"':'')).join('');
    return `<div class="rail"><div class="brand"><img src="media/northstar.svg" alt="">Northstar</div>
      <div class="eyebrow">Workspace</div><nav aria-label="Northstar">${links}</nav>
      ${compact?actions('hide-menu','Close menu','plain'):''}<div class="rail-space"></div>
      <svg class="ribbon" viewBox="0 0 242 200" aria-hidden="true" fill="none" stroke="#8061f9" opacity=".48" stroke-width=".65">${wave}</svg>
      <div class="rail-footer"><strong>Synthetic environment</strong><small>Financial execution disabled</small></div></div>`;
  }
  function top(title,summary,controls=''){
    return `<div class="heading"><div><h1 tabindex="-1">${title}</h1><p>${summary}</p></div><div class="actions">${controls}</div></div>`;
  }
  function screenContent(focus=true){
    $('#sidebar').innerHTML=rail();
    $('#crumb').textContent=sections[screen];
    document.title=sections[screen]+' · Northstar demo';
    if(screen==='batch') drawBatch();
    if(screen==='work'||screen==='queue'){
      const isWork=screen==='work';
      main.innerHTML=top(sections[screen],isWork?'Inspect the source of each invoice in the current sample batch.':'Track each sample from intake to comparison.',actions('go-batch','Back to batch'))+
        `<div class="options">${batch.files.map((x,i)=>actions(isWork&&!batch.repeat?'review-'+i:'open-'+i,`<span><strong>${x.file}</strong><small>${batch.name} · ${i<count?stateRow(i):'Processing'} · ${batch.repeat?'Rejected':reviewed.has(i)?'Reviewed':'Review pending'}</small></span><b>${isWork&&!batch.repeat?'Review source':'Inspect'} →</b>`,'',i>=count?'disabled':'')).join('')}</div>`;
    }
    if(screen==='overview'||screen==='intake'){
      const intake=screen==='intake';
      main.innerHTML=top(sections[screen],intake?'Start with a bundled scenario. No files leave your device.':'Explore five invoice scenarios in the simulated workspace.',actions('go-batch','Invoice batches'))+
        `<div class="options">${examples.map((x,i)=>actions((intake?'new-':'scene-')+i,`<span><strong>${x.title}</strong><small>${x.info}</small></span><b>${intake?'Select samples':'Open batch'} →</b>`)).join('')}</div>`;
    }
    if(screen==='erp')main.innerHTML=top('ERP delivery','This simulation has no connection to Odoo.',actions('go-batch','Back to batch'))+
      `<div class="card subcard"><div class="row"><h2>Delivery disabled</h2><span class="badge pending">0 sent</span></div><p>Purchase order details are fixed examples. Source review never releases an invoice, authorizes a payment or creates a vendor bill.</p></div>`;
    if(focus){$('h1').focus({preventScroll:true});window.scrollTo(0,0)}
  }
  function resetFilters(){filter=0;term='';result='';sort='';checked.clear()}
  function choose(i,play=false){
    clearTimeout(timer);
    batch=examples[i];screen='batch';pending=play;count=play?0:batch.files.length;
    resetFilters();reviewed.clear();
    screenContent();
    announce(play?'Processing 0 of '+batch.files.length+' sample invoices.':batch.name+' loaded.');
    if(play)timer=setTimeout(step,1050);
  }
  function step(){
    count++;
    pending=count<batch.files.length;
    if(panel.open)paused=true;
    if(screen==='batch'&&!panel.open)update();
    if(!panel.open&&['queue','work'].includes(screen))screenContent(false);
    announce(`${count} of ${batch.files.length} processed. ${pending?'':batch.repeat?'Duplicates rejected. No value added.':'Comparison complete.'}`);
    if(pending)timer=setTimeout(step,1200);
  }
  function dial(){
    const lines=Array.from({length:48},(_,i)=>`<line x1="48" y1="5" x2="48" y2="13" transform="rotate(${i*7.5} 48 48)" stroke="#393950" stroke-width="3.1" stroke-linecap="round"/>`).join('');
    return `<div class="dial" role="progressbar" aria-label="Files processed" aria-valuemin="0" aria-valuemax="${batch.files.length}" aria-valuenow="0"><svg viewBox="0 0 96 96" aria-hidden="true">${lines}</svg><span id="progress"></span></div>`;
  }
  const animations=new WeakMap();
  function number(node,target,amount=false){
    cancelAnimationFrame(animations.get(node));
    const old=Number(node.textContent)||0;
    const start=performance.now();
    function tick(now){
      const t=reduce.matches||old===target?1:Math.min(1,(now-start)/520);
      const n=old+(target-old)*(1-(1-t)**3);
      node.textContent=amount?money(n):String(Math.round(n));
      if(t<1)animations.set(node,requestAnimationFrame(tick));
    }
    tick(start);
  }
  function drawBatch(){
    const labels=[['tick','Matched','green'],['warning','Exceptions','amber'],['copy','Duplicates','pink'],['eye','Reviewed','purple']];
    const chips=labels.map(([ic,n,c],i)=>`<section class="metric" style="--accent:var(--${c})"><h2>${icon(ic,21)}${n}</h2><b id="m${i}">0</b></section>`).join('');
    const history=examples.map((x,i)=>`<option value="${i}" ${x===batch?'selected':''}>${batchName(x)}</option>`).join('');
    const buttons=actions('replay',icon('replay',16)+'Replay','flat')+actions('new','+ New batch','primary');
    main.innerHTML=top('Invoice batches','Compare supplier invoices with purchase orders and resolve exceptions.',buttons)+
      `<div class="history"><label for="history">Batch history</label><select id="history">${history}</select><span class="note">Financial execution disabled</span></div>
       <div class="metrics"><section class="metric dial-card">${dial()}<div><h2 id="state"></h2><p id="status"></p></div></section>${chips}</div>
       <section class="card totals" aria-label="Comparison summary"><div><div class="money"><strong>SAR <span id="value">0.00</span></strong><span id="unique"></span><span id="over"></span><span>Below PO · SAR 0.00</span><b id="compared"></b></div><div class="orders" id="orders"></div></div>
        <div class="bars">${['Matched','Exceptions'].map((n,i)=>`<div class="legend">${n}<div class="track ${i?'amber':''}"><i></i></div><span id="bar${i}"></span></div>`).join('')}</div></section>
       <details class="guide"><summary>How to read these totals and filters</summary><p>Progress counts every finished file, including rejected duplicates. Matched and Exceptions share the total file count. The value excludes duplicates. Source review is a separate human step. Use Batch history to explore examples or New batch to run one.</p></details>
       <section class="results card" aria-label="Invoice results"><div class="tabs" role="group" aria-label="Filter invoices"></div>
       <div class="tools"><label>${icon('glass',19)}<input id="search" type="search" maxlength="64" spellcheck="false" autocomplete="off" placeholder="Invoice, supplier, PO or file…" aria-label="Search sample invoices"></label>
       <select id="results" aria-label="Matching result"><option value="">All matching results</option>${['Matched','Quantity discrepancy','Price discrepancy','Duplicate detected'].map(s=>`<option>${s}</option>`).join('')}</select>
       <select id="sort" aria-label="Sort order"><option value="">File order</option><option value="reverse">Reverse order</option></select></div>
       <table><thead><tr><th><input type="checkbox" id="all" aria-label="Select all visible invoices"></th><th>Invoice</th><th>Supplier / PO</th><th>Total</th><th>Match</th><th>Source</th><th>Release / ERP</th><th>Finance / Sync</th></tr></thead><tbody></tbody></table>
       <div class="row tablefoot"></div></section><p class="note">Select an invoice reference to inspect differences and ERP status. A match grants no release or financial approval.</p>`;
    $('#search').value=term;$('#results').value=result;$('#sort').value=sort;update();
  }
  function update(){
    const n=batch.files.length, matched=batch.files.filter((_,i)=>preliminary(i)).length;
    const values=[matched,count-matched,batch.repeat?count:0,reviewed.size];
    const unique=batch.repeat?0:count;
    const status=pending?'Processing':batch.repeat?'Failed':'Complete';
    $('#state').textContent=status;
    $('#state').classList.toggle('bad',!pending&&!!batch.repeat);
    $('#status').textContent=`${unique} processed · ${batch.repeat?count:0} failed`;
    $('#progress').textContent=count+'/'+n;
    $('.dial').setAttribute('aria-valuenow',count);
    const palette=['#70ebcd','#6cddec','#71c2ff','#8a9afe','#9c84ff','#a180fc','#8b93ff','#76b7ff'];
    const segments=all('.dial line');
    const fill=()=>segments.forEach((el,i)=>{el.style.transitionDelay=reduce.matches?'0ms':(i*7)+'ms';el.setAttribute('stroke',i<48*count/n?(batch.repeat?'#ff897e':palette[Math.floor(i/6)]):'#393950')});
    if(reduce.matches)fill();else requestAnimationFrame(fill);
    values.forEach((val,i)=>{
      const box=$('#m'+i);box.classList.toggle('live',val>0);number(box,val);
      if(i<2){
        $('#bar'+i).textContent=val+' / '+n;
        const bar=all('.track i')[i];bar.getBoundingClientRect();bar.style.width=(100*val/n)+'%';
      }
    });
    number($('#value'),batch.sums[count],true);
    $('#unique').textContent=unique+' unique invoice'+(unique===1?'':'s');
    $('#compared').textContent=unique+' compared';
    $('#over').textContent='Above PO · SAR '+(count&&batch.key==='price'?'2.30':'0.00');
    $('#orders').innerHTML=batch.repeat&&!pending?'<strong class="red">All files were rejected as duplicates. No additional invoice value was recorded.</strong>':
      pending&&!count?'<span>Reading bundled samples…</span>':
      batch.files.slice(0,unique).map((f,i)=>`<div class="order">${actions('open-'+i,f.po+' / Line '+f.line,'link')}<span>${f.qty} unit${f.qty==='1'?'':'s'} needed</span><span>${f.available} available after holds</span></div>`).join('')+(unique?'<span>Validation reserves no units in this demo.</span>':'');
    const oldFocus=document.activeElement?.dataset.act;
    $('.tabs').innerHTML=tabs.map((t,i)=>actions('tab-'+i,t+'<span>'+batch.files.filter((_,k)=>isTab(k,i)).length+'</span>','','aria-pressed="'+(filter===i)+'"')).join('');
    if(oldFocus?.startsWith('tab-'))$('[data-act="'+oldFocus+'"]').focus();
    rows();
  }
  function isTab(i,t){
    return t===0 || i<count&&[true,preliminary(i),!preliminary(i),!batch.repeat&&!reviewed.has(i),reviewed.has(i)][t];
  }
  function visibleRows(){
    const list=batch.files.map((x,i)=>i).filter(i=>isTab(i,filter)&&(!result||i<count&&result===stateRow(i))&&
      (!term||['ref','file','po','supplier'].some(k=>batch.files[i][k].toLowerCase().includes(term))));
    return sort?list.reverse():list;
  }
  function rows(){
    const list=visibleRows();
    $('tbody').innerHTML=list.map(i=>{
      const f=batch.files[i],dup=batch.repeat,flag=stateRow(i);
      if(i>=count)return `<tr><td></td><td><strong>${f.file}</strong><small>Processing…</small></td><td colspan="6"><i class="skeleton"></i></td></tr>`;
      return `<tr class="${checked.has(i)?'chosen':''}"><td><input type="checkbox" data-pick="${i}" aria-label="Select ${f.file}" ${checked.has(i)?'checked':''}></td>
        <td>${actions('open-'+i,dup?f.file:f.ref,'link')}<small>${dup?'Rejected · No extraction':f.format}</small></td>
        <td data-label="Supplier / PO">${dup?'—':f.supplier}<small>${dup?'—':f.po}</small></td>
        <td data-label="Total"><strong>${dup?'—':f.gross}</strong><small>SAR</small></td>
        <td data-label="Match"><span class="badge ${preliminary(i)?'':'bad'}">${flag}</span><small>${preliminary(i)?'Preliminary':'1 finding'}</small></td>
        <td data-label="Source">${dup?'—':actions('review-'+i,reviewed.has(i)?'Reviewed':'Review','link','aria-label="Review source for '+f.ref+'"')}</td>
        <td data-label="Release / ERP">Not released<small>Not sent</small></td>
        <td data-label="Finance / sync">Unavailable<small>Never</small></td></tr>`;
    }).join('')||'<tr><td colspan="8">No invoices match this filter. '+actions('clear','Clear filters','link')+'</td></tr>';
    const total=list.filter(i=>i<count);
    $('#all').disabled=!total.length;
    $('#all').checked=!!total.length&&total.every(i=>checked.has(i));
    $('#all').indeterminate=!$('#all').checked&&total.some(i=>checked.has(i));
    $('.tablefoot').innerHTML=`<span>${checked.size?checked.size+' selected':list.length+' of '+batch.files.length+' invoices'}</span>`+
      (checked.size?actions('selected','Inspect selection →','link'):batch.key==='match'&&!pending?actions('repeat','Resubmit both samples →','link'):'<span>Page 1 of 1</span>');
  }
  function show(title,body,buttons){
    if(!panel.open)returnTo=document.activeElement;
    panel.innerHTML=`<div class="panel-head"><h2 id="panelTitle" tabindex="-1">${title}</h2>${actions('close',icon('close',24),'plain','aria-label="Close panel"')}</div>
      <div class="panel-body" tabindex="0" role="region" aria-label="Details">${body}</div><div class="panel-foot">${buttons}</div>`;
    if(!panel.open)panel.showModal();
    $('#panelTitle').focus();
  }
  panel.addEventListener('close',()=>{
    if(panel.open)return;
    panel.innerHTML='';
    if(paused){screenContent(false);paused=false}
    if(returnTo?.isConnected)returnTo.focus({preventScroll:true});
    else $('h1').focus({preventScroll:true});
    returnTo=null;
  });
  const done=actions('close','Done');
  function samples(){
    const b=examples[chosen];
    $('#samples').innerHTML=`<p>${b.info}</p><h3>Bundled documents</h3>
      <p>Select ${b.files.length===2?'both samples':'the sample'} to start this scenario. Only these examples are available.</p>
      ${b.files.map(x=>`<label class="pick"><input type="checkbox" class="sample"><span><b>${x.file}</b><small>${x.ref} · ${x.supplier}</small></span><span class="file-kind">${x.format}</span></label>`).join('')}
      <div class="subcard"><b>Interactive Demo · Synthetic Data</b><p>AI processing and ERP comparisons are simulated. There is no upload or connection to a business system.</p></div>`;
    const go=$('[data-act="start"]');
    go.disabled=true;
    go.textContent=b.repeat?'Resubmit samples':'Start processing';
  }
  function startBatch(i){
    chosen=i;
    const menu=examples.map((x,k)=>`<option value="${k}" ${i===k?'selected':''}>${x.title}</option>`).join('');
    show('New demo batch',`<label class="field">Scenario<select id="scenario">${menu}</select></label><div id="samples"></div>`,
      actions('close','Cancel')+actions('start','Start processing','primary','disabled'));
    samples();
  }
  function group(list,compact=false){
    return `<div class="triplet ${compact?'compact':''}">${list.map(([k,v,c])=>`<div><span>${k}</span><b class="${c||''}">${v}</b></div>`).join('')}</div>`;
  }
  function finding(f){
    const d=f.issue;
    if(!d)return '';
    return `<h3>Primary findings (1)</h3><article class="finding">
      <div class="row"><h4>Line 1 · ${d.field}</h4><span class="badge bad">Blocking</span></div>
      <small>ERP comparison · Primary finding</small><p>${d.reason}</p>
      ${group([['Invoice',d.actual],['Expected',d.expected],['Difference',d.change,'red']])}
      <small><b>Evidence</b> · ${f.po} · PO line ${f.line} · ${d.field}</small>
      <p><strong>Next · ${d.next}</strong></p></article>`;
  }
  function inspect(i){
    current=i;
    const f=batch.files[i];
    const selection=checked.has(i)?[...checked]:batch.files.map((_,j)=>j).filter(j=>j<count);
    const next=selection[(selection.indexOf(i)+1)%selection.length];
    const move=selection.length>1?actions('open-'+next,'Next invoice'):'';
    if(batch.repeat){
      show(f.file,`<div class="eyebrow">Duplicate prevention</div><div class="row titleline"><h2>Repeated submission</h2>
        <span class="badge bad">Duplicate detected</span></div>
        <div class="finding"><h4>Already in Supplier invoices</h4><p>This sample was part of the first batch. Processing stopped before extraction. The original invoice remains in the sample history.</p></div>
        <h3>Additional invoice value</h3><h2>SAR 0.00</h2><p>No second comparison, release or ERP delivery is available.</p>`,move+done);
      return;
    }
    const source=['Product','Qty','Unit price','Net','Tax'].map(n=>`<span>${n}</span>`).join('')+
      [f.product,f.qty,f.price,f.net,f.vat].map(n=>`<b>${n}</b>`).join('');
    const summary=group([['Source',reviewed.has(i)?'Reviewed':'Review required'],['Release','Not released'],['ERP delivery','Not sent'],
      ['Finance','Unavailable'],['Sync','Never'],['Environment','Simulation']],true);
    show(f.ref,`<div class="eyebrow">Invoice comparison</div>
      <div class="row titleline"><h2>${f.supplier}</h2><span class="badge ${f.issue?'bad':''}">${f.status}</span></div>
      <p>${f.po}　 /　 SAR ${f.gross}　 /　 ${f.format}</p>
      <p><strong>Preliminary comparison. No units reserved. Release unavailable.</strong></p>
      <p>Gross difference vs PO · SAR ${f.gap}</p>${finding(f)}
      <h3>Source lines</h3><div class="source-line">${source}</div>
      <h3>ERP purchase order lines</h3><div class="subcard"><strong>${f.product} · PO line ${f.line}</strong>
      <p>${f.supplier} · UoM 1 · SAR ${f.rate} · Discount 0.0% · Tax 15.0%</p>
      <p class="po">Ordered ${f.available} · Billed 0.0 · Reserved 0 · Available ${f.available}</p></div>
      <h3>Workflow and ERP status</h3>${summary}<p>The purchase order and comparison are simulated. Human review is required before any operational decision.</p>`,
      move+actions('review-'+i,'Review source','primary')+done);
  }
  function review(i){
    current=i;
    const f=batch.files[i], seen=reviewed.has(i);
    const rows=[['Supplier',f.supplier],['Invoice',f.ref],['Date',f.date],['PO',f.po],['Product',f.product],
      ['Quantity',f.qty],['Unit price',f.price],['Net',f.net],['VAT',f.vat],['Total (SAR)',f.gross]];
    const source=rows.map(([label,v])=>`<div class="row"><span>${label}</span><b>${v}</b></div>`).join('');
    const fields=rows.map(([label,v])=>`<label class="pick"><input type="checkbox" class="read" ${seen?'checked disabled':''}><span><small>${label}</small><b>${v}</b></span></label>`).join('');
    show('Source review',`<div class="eyebrow">${f.pdf?'Digital PDF · Simulated AI extraction':'Structured sample · Simulated fields'}</div>
      <h2>${f.file}</h2><p>${seen?'Source reviewed in this demo.':'Check each proposed field against the sample invoice.'} Human review remains required. This exercise grants no financial authority.</p>
      ${f.issue?'<div class="finding"><b>'+f.status+' · Source review leaves this exception open.</b></div>':''}
      <div class="review-grid"><section class="receipt"><h3>Sample invoice</h3><small>${f.format} · Recreated preview</small>${source}</section>
      <section><h3 class="review-title">Proposed fields</h3>${fields}</section></div>`,
      actions('open-'+i,'Comparison')+(seen?done:actions('mark','Mark reviewed','primary','disabled')));
  }
  document.addEventListener('change',event=>{
    const el=event.target;
    if(el.id==='scenario'){chosen=Number(el.value);samples()}
    if(el.matches('.sample'))$('[data-act="start"]').disabled=!!$('.sample:not(:checked)');
    if(el.matches('.read'))$('[data-act="mark"]').disabled=!!$('.read:not(:checked)');
    if(el.id==='history')choose(Number(el.value));
    if(el.id==='results'){result=el.value;rows()}
    if(el.id==='sort'){sort=el.value;rows()}
    if(el.id==='all'){
      visibleRows().filter(i=>i<count).forEach(i=>el.checked?checked.add(i):checked.delete(i));
      rows();
    }
    if(el.matches('[data-pick]')){
      const i=Number(el.dataset.pick);
      el.checked?checked.add(i):checked.delete(i);
      rows();$('[data-pick="'+i+'"]').focus({preventScroll:true});
    }
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='search'){term=e.target.value.toLowerCase();rows()}
  });
  document.addEventListener('click',event=>{
    const act=event.target.closest('button[data-act]')?.dataset.act;
    if(!act)return;
    const [key,arg]=act.split('-'), i=Number(arg);
    switch(key){
      case 'menu':navigation.innerHTML=rail(true);navigation.showModal();break;
      case 'hide':navigation.close();break;
      case 'go':if(navigation.open)navigation.close();screen=arg;screenContent();break;
      case 'scene':choose(i);break;
      case 'new':startBatch(arg?i:0);break;
      case 'repeat':startBatch(3);break;
      case 'start':if(!$('.sample:not(:checked)')){panel.close();choose(chosen,true)}break;
      case 'close':panel.close();break;
      case 'replay':choose(examples.indexOf(batch),true);break;
      case 'reset':choose(0);announce('Demo reset. All review marks cleared.');break;
      case 'open':inspect(i);break;
      case 'selected':inspect([...checked][0]);break;
      case 'review':review(i);break;
      case 'mark':
        if($('.read')&&!$('.read:not(:checked)')){
          reviewed.add(current);panel.close();screenContent();
          announce('Source reviewed in this demo. No financial approval.');
        }
        break;
      case 'tab':filter=i;update();break;
      case 'clear':resetFilters();screenContent();break;
    }
  });
  for(const name of ['dragover','drop'])document.addEventListener(name,e=>e.preventDefault());
  $('#menu').innerHTML=icon('menu');
  screenContent(false);
})();
