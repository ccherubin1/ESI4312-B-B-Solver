// Every constraint row [a,b,c] represents ax₁ + bx₂ ≤ c.
const homework = {objective:[8,11], rows:[[5,7,40],[4,2,24]]};
const EPS = 1e-9;
const variable = i => ['x₁','x₂'][i];
const number = n => String(Number(n.toFixed(4)));
const point = p => '(' + p.map(number).join(', ') + ')';
const value = (c,p) => c[0]*p[0] + c[1]*p[1];

function relaxation(model, restrictions) {
  const rows = [...model.rows, [-1,0,0], [0,-1,0], ...restrictions.map(r=>r.row)];
  let best = null;
  for (let i=0; i<rows.length; i++) {
    const [a,b,c] = rows[i];
    for (const [d,e,f] of rows.slice(i+1)) {
      const determinant = a*e-b*d;
      if (Math.abs(determinant) <= EPS) continue;
      const p = [(c*e-b*f)/determinant, (a*f-c*d)/determinant];
      if (!rows.every(row=>value(row,p)<=row[2]+EPS)) continue;
      const z = value(model.objective,p);
      if (!best || z > best.z+EPS) best = {p,z};
    }
  }
  return best;
}

class Search {
  constructor(model=homework) {
    this.model=model;
    this.nodes=[];
    this.frontier=[];
    this.count=0;
    this.best=null;
    this.add(null,null);
  }
  add(parent, restriction) {
    const node={id:this.nodes.length+1, parent, restrictions:parent?[...parent.restrictions,restriction]:[],
      edge:restriction?.label, children:[], status:'Pending', reason:'Waiting for its LP relaxation.'};
    this.nodes.push(node);
    if (parent) parent.children.push(node);
    this.frontier.push(node);
    return node;
  }
  step() {
    const n=this.frontier.pop();
    if (!n) return;
    n.order=++this.count;
    n.before=this.best;
    n.lp=relaxation(this.model,n.restrictions);
    if (!n.lp) {
      n.status='Infeasible';
      n.reason='No point satisfies the original constraints together with all the branch restrictions. Close this subtree.';
      return n;
    }
    const {p,z}=n.lp;
    const i=p.findIndex(v=>Math.abs(v-Math.round(v))>EPS);
    if (i<0) {
      n.status='Integer feasible';
      const candidate=p.map(Math.round);
      const cz=value(this.model.objective,candidate);
      if (!this.best || cz>this.best.z+EPS) {
        this.best={p:candidate,z:cz};
        n.reason='Both coordinates are integers. Update the incumbent to '+number(cz)+'. This node has reached its LP upper bound.';
      } else n.reason='This integer solution attains the node upper bound. Keep the incumbent of '+number(this.best.z)+'.';
    } else if (this.best && z<=this.best.z+EPS) {
      n.status='Bound pruned';
      n.reason='The LP upper bound '+number(z)+' ≤ incumbent '+number(this.best.z)+'. No integer solution below this node can improve it.';
    } else {
      n.status='Branched';
      const low=Math.floor(p[i]), high=Math.ceil(p[i]);
      const name=variable(i);
      n.reason=name+' = '+number(p[i])+' is fractional. Every integer solution must satisfy '+name+' ≤ '+low+' or '+name+' ≥ '+high+'.';
      // Allocate lower child first, then place it on top of the depth-first stack.
      const axis=i===0?[1,0]:[0,1];
      const left=this.add(n,{row:[...axis,low],label:name+' ≤ '+low});
      this.add(n,{row:[-axis[0],-axis[1],-high],label:name+' ≥ '+high});
      this.frontier.splice(this.frontier.length-2,1);
      this.frontier.push(left);
    }
    return n;
  }
}
