// Pure numerical models adapted from the two source repositories; no DOM or WebGL.
export type ReactionKind = 'caco3' | 'fes';
export type Parameters = { concentration: number; diameter: number; mass: number; temperature: number; solutionVolumeMl: number; k: number; order: number; efficiency: number; dissolved: number; gasCondition: 'ambient' | 'standard' };
export type Point = { time: number; volume: number };
export const levels = [0.5, 0.75, 1, 1.25, 1.5];
export const defaults = (kind: ReactionKind): Parameters => ({ concentration: 1, diameter: 2, mass: kind === 'fes' ? 1.76 : .25, temperature: 25, solutionVolumeMl: kind === 'fes' ? 100 : 25, k: .005, order: 1, efficiency: .86, dissolved: 125, gasCondition: 'ambient' });
export const info = { fes: { solid: 'FeS', gas: 'H₂S', equation: 'FeS + 2HCl → FeCl₂ + H₂S↑' }, caco3: { solid: 'CaCO₃', gas: 'CO₂', equation: 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O' } };
export class Reaction {
  readonly p: Parameters;
  readonly initialSolid: number; readonly initialAcid: number; readonly limit: number; readonly molarMass: number; readonly molarVolume: number; readonly solutionVolumeMl: number; readonly solutionVolumeL: number;
  readonly theoretical: number; readonly predicted: number;
  readonly table: {time: number; extent: number}[] = [{time: 0, extent: 0}];
  time = 0; extent = 0; done = false; history: Point[] = [{time: 0, volume: 0}];
  initialRate: number | null = null;
  constructor(readonly kind: ReactionKind, p: Parameters) {
    this.p = {...p, mass: kind === 'fes' ? 1.76 : p.mass};
    this.molarMass = kind === 'fes' ? 88 : 100.086;
    this.molarVolume = kind === 'fes' ? (p.gasCondition === 'ambient' ? 24790 : 22400) : 24465.4;
    this.initialSolid = this.p.mass / this.molarMass;
    this.solutionVolumeMl = this.p.solutionVolumeMl;
    this.solutionVolumeL = this.solutionVolumeMl / 1000;
    this.initialAcid = p.concentration * this.solutionVolumeL;
    this.limit = Math.min(this.initialSolid, this.initialAcid / 2);
    this.theoretical = this.limit * this.molarVolume;
    this.predicted = this.measure(this.limit);
    if (kind === 'fes') {
      // All five original concentration levels have FeS as limiting reagent.
      // Integrate in normalized radius space, which removes the endpoint singularity in dx/dt.
      const n = 1200; const h = 1/n;
      const slope = (u: number) => 3*this.initialSolid / (p.k * (2/p.diameter) * this.concentration(this.initialSolid*(1-(1-u)**3))**p.order);
      for (let i=1; i<=n; i++) {
        const a=(i-1)*h, b=i*h;
        this.table.push({time: this.table[i-1].time + h*(slope(a)+4*slope((a+b)/2)+slope(b))/6, extent: i===n ? this.limit : this.initialSolid*(1-(1-b)**3)});
      }
      this.initialRate = this.rate(0)*this.molarVolume;
    }
  }
  concentration(x = this.extent) { return Math.max(0, (this.initialAcid-2*x)/this.solutionVolumeL); }
  rate(x = this.extent) {
    const fraction = Math.max(0, 1-x/this.initialSolid), p=this.p;
    if (this.kind==='fes') return p.k*(2/p.diameter)*this.concentration(x)**p.order*fraction**(2/3);
    return .005*(p.mass/2)*(2/p.diameter)*this.concentration(x)*fraction**(2/3)*Math.exp(35000/8.314462618*(1/298.15-1/(p.temperature+273.15)));
  }
  measure(x: number) { const v=x*this.molarVolume; return this.kind==='fes' ? Math.max(0,v*this.p.efficiency-this.p.dissolved*this.molarVolume/24790) : v; }
  get volume() { return this.measure(this.extent); }
  get fraction() { return Math.max(0,1-this.extent/this.initialSolid); }
  get conversion() { return this.extent/this.limit; }
  get endTime() { return this.table[this.table.length-1].time; }
  private interpolate(value: number, from: 'time'|'extent', to: 'time'|'extent') {
    let a=0,b=this.table.length-1;
    if(value<=0) return 0;
    if(value>=this.table[b][from]) return this.table[b][to];
    while(b-a>1) { const mid=(a+b)>>1; if(this.table[mid][from]<=value) a=mid; else b=mid; }
    const l=this.table[a], r=this.table[b]; return l[to]+(r[to]-l[to])*(value-l[from])/(r[from]-l[from]);
  }
  timeAtExtent(x: number) { return this.interpolate(x,'extent','time'); }
  volumeAt(t: number) { return this.measure(this.interpolate(t,'time','extent')); }
  get lag() { return this.predicted>0 ? this.timeAtExtent(this.p.dissolved/24790/this.p.efficiency) : null; }
  curve(stride=1): Point[] {
    const points=this.table.filter((_,i)=>i%stride===0||i===this.table.length-1).map(p=>({time:p.time,volume:this.measure(p.extent)}));
    if(this.kind==='fes'&&this.lag!==null&&this.lag>0) points.push({time:this.lag,volume:0});
    return points.sort((a,b)=>a.time-b.time);
  }
  advance(seconds: number) {
    const before=this.extent;
    if(this.done||!Number.isFinite(seconds)||seconds<=0) return 0;
    if(this.kind==='fes') {
      this.time=Math.min(this.endTime,this.time+seconds); this.extent=this.interpolate(this.time,'time','extent'); this.done=this.time>=this.endTime;
    } else {
      const target=.995*this.limit;
      // Fixed upper step, clip to target; no forced depletion of excess reagent.
      for(let left=seconds;left>1e-10&&!this.done;) {
        const h=Math.min(left,.01,this.time<1?1-this.time:Infinity);
        const x=this.extent, a=this.rate(x), b=this.rate(x+h*a/2), c=this.rate(x+h*b/2), d=this.rate(x+h*c);
        const dx=h*(a+2*b+2*c+d)/6;
        if(dx>=target-x) { this.time+=h*(target-x)/dx; this.extent=target; this.done=true; }
        else { this.extent+=dx; this.time+=h; }
        left-=h;
        if(this.initialRate===null&&(this.time>=1-1e-12||this.done)) this.initialRate=this.volume;
      }
    }
    if(this.time-this.history[this.history.length-1].time>=.2||this.done) this.history.push({time:this.time,volume:this.volume});
    return this.extent-before;
  }
}
// Excel vi-VN: semicolon separates columns, comma separates decimal digits.
export function serializeCSV(points: Point[], kind: ReactionKind, excel = true): string {
  const delimiter = excel ? ';' : ',';
  const spacer = excel ? delimiter + delimiter : '';
  const numeric = (value: number) => excel ? String(value).replace('.', ',') : String(value);
  // Excel export leaves columns B and C empty so the two measured variables
  // appear visually separated in columns A and D. CSV-standard export stays compact.
  return ['time_s'+spacer+delimiter+(kind==='fes'?'h2s_ml':'co2_ml'), ...points.map(p=>numeric(p.time)+spacer+delimiter+numeric(p.volume))].join('\r\n')+'\r\n';
}
export function parseCSV(text: string, kind: ReactionKind): Point[] {
  const lines=text.replace(/^\uFEFF/,'').trim().split(/\r\n|\n|\r/);
  const directive=lines[0]?.trim().match(/^sep=([;,\t])$/i);
  if(directive) lines.shift();
  const header=(lines.shift()||'').trim();
  const expected=kind==='fes'?'h2s_ml':'co2_ml';
  const headerDelimiter=header.includes(';')?';':header.includes('\t')?'\t':',';
  const headerCells=header.split(headerDelimiter).map(c=>c.trim().replace(/^"|"$/g,'')).filter(Boolean);
  if(headerCells.length!==2||headerCells[0].toLowerCase()!=='time_s'||headerCells[1].toLowerCase()!==expected) throw Error(`Cần tiêu đề time_s;${expected} (đúng loại khí)`);
  const points=new Map<number,number>(); let last=-1;
  for(const [index,line] of lines.entries()) {
    if(!line.trim()) continue;
    const delim=line.includes(';')?';':line.includes('\t')?'\t':',';
    const cells=line.split(delim).map(c=>c.trim()).filter(Boolean);
    const nums=cells.map(c=>{const v=c.replace(/^"|"$/g,'').trim();return v&&/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(v)?Number(v.replace(',','.')):NaN;});
    if(nums?.length!==2||nums.some(v=>!Number.isFinite(v)||v<0)) throw Error(`Dòng dữ liệu ${index+1}: cần hai số hữu hạn, không âm`);
    const [t,v]=nums;
    if(kind==='caco3'&&t<=last) throw Error('Thời gian phải tăng dần');
    last=t; points.set(t,v);
    if(points.size>20000) throw Error('CSV vượt 20.000 điểm');
  }
  if(!points.size) throw Error('Không có dữ liệu hợp lệ');
  return [...points].sort((a,b)=>a[0]-b[0]).map(([time,volume])=>({time,volume}));
}
// Compare against the actual recorded run, without extrapolating unfinished data.
export function recordedVolumeAt(points: Point[], time: number): number|null {
  if(!points.length||time<points[0].time||time>points[points.length-1].time) return null;
  let lo=0,hi=points.length-1;
  while(hi-lo>1){const mid=(lo+hi)>>1;if(points[mid].time<=time)lo=mid;else hi=mid;}
  const a=points[lo],b=points[hi];
  return a.time===b.time?a.volume:a.volume+(b.volume-a.volume)*(time-a.time)/(b.time-a.time);
}
