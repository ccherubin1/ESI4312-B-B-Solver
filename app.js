const el=id=>document.getElementById(id);
let search, selected;
function expression(c) {
  return c.map((a,i)=>number(a)+variable(i)).join(' + ');
}
el('formula').innerHTML='<b>Maximize z = '+expression(homework.objective)+'</b>'+homework.rows.map(r=>expression(r.slice(0,2))+' ≤ '+r[2]).join('<br>')+'<br>x₁, x₂ ≥ 0 and integer';

function treeNode(n) {
  const li=document.createElement('li');
  const b=document.createElement('button');
  b.className='node';
  b.setAttribute('aria-pressed',String(n===selected));
  const statusClass=n.status.split(' ')[0].toLowerCase();
  b.innerHTML='<b>N'+n.id+'</b><span class="edge">'+(n.edge||'Root')+'</span><span class="state '+statusClass+'">'+n.status+'</span>'+(n.lp?'<small>z = '+number(n.lp.z)+'</small>':'');
  b.onclick=()=>{
    selected=n;
    el('tree').querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
    b.setAttribute('aria-pressed','true');
    inspect();
  };
  li.append(b);
  if(n.children.length) {
    const ul=document.createElement('ul');
    n.children.forEach(child=>ul.append(treeNode(child)));
    li.append(ul);
  }
  return li;
}
function inspect() {
  const n=selected;
  const fields=[
    ['Branch restrictions',n.restrictions.map(r=>r.label).join(' and ')||'Original feasible region'],
    ['LP coordinates',n.lp?point(n.lp.p):n.order?'No feasible point':'Pending'],
    ['LP upper bound',n.lp?number(n.lp.z):n.order?'Infeasible':'Pending'],
    ['Incumbent before decision',n.order?(n.before?number(n.before.z):'None yet'):'Pending']
  ];
  el('details').innerHTML='<h3>N'+n.id+' · '+n.status+'</h3>'+(n.order?'Explored at step '+n.order:'Awaiting exploration')+'<dl>'+fields.map(([key,v])=>'<dt>'+key+'</dt><dd>'+v+'</dd>').join('')+'</dl><p class="decision">'+n.reason+'</p>';
}
function render() {
  const root=search.nodes[0], done=search.frontier.length===0;
  el('rootLP').textContent=root.lp?point(root.lp.p)+' · upper bound '+number(root.lp.z):'Select Next step to solve the root.';
  el('bestLabel').textContent=done?'Certified optimum':'Incumbent';
  el('best').textContent=search.best?point(search.best.p):'None yet';
  el('objective').textContent=search.best?'z = '+number(search.best.z):'—';
  el('count').textContent=String(search.count);
  el('step').disabled=el('run').disabled=done;
  const ul=document.createElement('ul');
  ul.append(treeNode(root));
  el('tree').replaceChildren(ul);
  inspect();
}
function reset() {
  search=new Search();
  selected=search.nodes[0];
  render();
}
el('step').onclick=()=>{selected=search.step();render();};
el('run').onclick=()=>{while(search.frontier.length) selected=search.step();render();};
el('reset').onclick=reset;
reset();
