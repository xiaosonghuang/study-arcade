const inequalityUnits = @@INEQUALITY_UNITS@@;
const inequalityKey = 'inequality-studio';
const inequalityIndex = n => Number.isInteger(n) && n >= 0 && n < inequalityUnits.length;
function inequalityState(){
  const saved = getLab(inequalityKey) || {};
  const answers = {}, solved = [];
  inequalityUnits.forEach((unit,i)=>{
    const answer=saved.answers?.[i];
    if(Number.isInteger(answer) && answer>=0 && answer<unit.f.options.length)answers[i]=answer;
    if(saved.solved?.[i]===true)solved[i]=true;
  });
  return {unit:inequalityIndex(saved.unit)?saved.unit:0,mode:saved.mode==='mixed'?'mixed':'lessons',
    solved,answers,graded:saved.graded===true && Object.keys(answers).length===inequalityUnits.length};
}
function inequalitySummary(){
  if(!getLab(inequalityKey))return null;
  const s=inequalityState();
  return {solved:s.solved.filter(Boolean).length,score:s.graded?inequalityUnits.filter((u,i)=>s.answers[i]===u.f.a).length:null};
}
function renderInequalities(){
  const s=inequalityState(), unit=inequalityUnits[s.unit], panel=id('ineqPanel');
  function update(change){
    Object.assign(s,change);saveLab(inequalityKey,s);renderInequalities();
  }
  function switchPanel(change){update(change);panel.focus();}
  for(const [mode,button] of [['lessons','ineqLessons'],['mixed','ineqMixed']]){
    id(button).setAttribute('aria-pressed',String(s.mode===mode));
    id(button).onclick=()=>switchPanel({mode});
  }
  if(s.mode==='lessons'){
    panel.innerHTML='<label>Lesson <select id="ineqUnit">'+inequalityUnits.map((u,i)=>
      '<option value="'+i+'" '+(i===s.unit?'selected':'')+'>'+ (s.solved[i]?'✓ ':'')+(i+1)+'. '+esc(u.title)+'</option>').join('')+
      '</select></label><p id="ineqCount"></p><h2>'+esc(unit.title)+'</h2><p>'+esc(unit.rule)+'</p><ol>'+
      unit.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol><h3>Your turn</h3><p>'+esc(unit.g.prompt)+'</p><div class="choices">'+
      unit.g.options.map((o,j)=>'<button data-choice="'+j+'">'+esc(o)+'</button>').join('')+
      '</div><button id="ineqHint">Show a hint</button> <button id="ineqNext">'+(s.unit===7?'Take the mixed check':'Next lesson →')+'</button><p role="status" id="ineqFeedback"></p>';
    const count=()=>id('ineqCount').textContent=s.solved.filter(Boolean).length+' of 8 lesson checks solved';
    count();
    id('ineqUnit').onchange=e=>update({unit:Number(e.target.value)});
    id('ineqHint').onclick=()=>id('ineqFeedback').textContent=unit.g.hint;
    id('ineqNext').onclick=()=>switchPanel(s.unit===7?{mode:'mixed'}:{unit:s.unit+1});
    for(const b of panel.querySelectorAll('[data-choice]'))b.onclick=()=>{
      const correct=Number(b.dataset.choice)===unit.g.a;
      if(correct){
        s.solved[s.unit]=true;saveLab(inequalityKey,s);count();
        const option=id('ineqUnit').selectedOptions[0];
        if(!option.text.startsWith('✓'))option.text='✓ '+option.text;
      }
      id('ineqFeedback').textContent=correct?'Yes. '+unit.g.why:'Try again. '+unit.g.hint;
    };
  }else{
    const score=inequalityUnits.filter((u,i)=>s.answers[i]===u.f.a).length;
    panel.innerHTML='<h2>Mixed check</h2><p>'+ (s.graded?'You answered '+score+' of 8 correctly.':'Try eight fresh problems without hints. You can change your answers before checking.')+'</p>'+
      inequalityUnits.map((u,i)=>'<fieldset><legend>'+ (i+1)+'. '+esc(u.f.prompt)+'</legend>'+
        u.f.options.map((o,j)=>'<label><input type="radio" name="ineqQ'+i+'" data-unit="'+i+'" value="'+j+'" '+(s.answers[i]===j?'checked':'')+' '+(s.graded?'disabled':'')+'> '+esc(o)+'</label>').join('')+
        (s.graded?'<p>'+ (s.answers[i]===u.f.a?'Correct. ':'Correct choice: '+esc(u.f.options[u.f.a])+'. ')+esc(u.f.why)+'</p><button data-review="'+i+'">Review this lesson</button>':'')+'</fieldset>').join('')+
      '<button id="ineqFinish">'+(s.graded?'Try the check again':'Check my answers')+'</button><p id="ineqFeedback" role="status"></p>';
    for(const r of panel.querySelectorAll('input'))r.onchange=()=>{s.answers[r.dataset.unit]=Number(r.value);saveLab(inequalityKey,s)};
    for(const b of panel.querySelectorAll('[data-review]'))b.onclick=()=>switchPanel({mode:'lessons',unit:Number(b.dataset.review)});
    id('ineqFinish').onclick=()=>{
      if(s.graded){switchPanel({graded:false,answers:{}});return}
      if(Object.keys(s.answers).length<8){id('ineqFeedback').textContent='Choose an answer for each question first.';return}
      switchPanel({graded:true});
    };
  }
  function graph(){
    const n=Number(id('ineqBoundary').value), op=id('ineqSign').value;
    const left=op==='<'||op==='≤', closed=op==='≤'||op==='≥', position=(n+6)*100/12;
    const ray=document.querySelector('.ineqTrack i'), dot=document.querySelector('.ineqTrack b');
    ray.style.left=(left?0:position)+'%';ray.style.width=(left?position:100-position)+'%';
    dot.style.left=position+'%';dot.style.background=closed?'#604391':'white';
    const zero=(n===0)?closed:(left?n>0:n<0);
    id('ineqLineText').textContent='x '+op+' '+n+' · '+(closed?'Filled':'Open')+' circle at '+n+', shaded '+(left?'left':'right')+'. Zero '+(zero?'is':'is not')+' a solution.';
  }
  id('ineqBoundary').oninput=graph;id('ineqSign').onchange=graph;graph();
}
