
(function(){
var all=[];for(var t in DATA)DATA[t].forEach(function(r){all.push([t,r])});
function find(q,n){q=q.toLowerCase().trim();if(q.length<2)return[];var o=[];for(var i=0;i<all.length&&o.length<n;i++){if(all[i][1].name.toLowerCase().indexOf(q)>-1)o.push(all[i])}return o}
function wire(inp,box,go){inp.addEventListener('input',function(){var r=find(inp.value,12);box.innerHTML='';box.hidden=!r.length;r.forEach(function(x){var a=document.createElement('a');a.href='#';a.innerHTML=x[1].name+'<small>'+LABELS[x[0]]+'</small>';a.onclick=function(e){e.preventDefault();box.hidden=true;go(x)};box.appendChild(a)})})}
var nv=document.querySelector('header nav');if(nv){[['craft.html','Crafting'],['build.html','Building'],['vehicles.html','Vehicles'],['skills.html','Skills']].forEach(function(l){var a=document.createElement('a');a.href=ROOT+l[0];a.textContent=l[1];nv.appendChild(a)})}
var q=document.getElementById('q');if(q)wire(q,document.getElementById('res'),function(x){location.href=ROOT+x[0]+'/'+x[1].slug+'.html'});
document.querySelectorAll('table.sort').forEach(function(tb){var ths=tb.tHead.rows[0].cells;for(let c=0;c<ths.length;c++)ths[c].onclick=function(){var d=this.dataset.d=this.dataset.d==='1'?'-1':'1';var rows=[].slice.call(tb.tBodies[0].rows);rows.sort(function(a,b){var x=a.cells[c].textContent,y=b.cells[c].textContent;var nx=parseFloat(x),ny=parseFloat(y);if(isNaN(nx)&&isNaN(ny))return x.localeCompare(y)*d;if(isNaN(nx))return 1;if(isNaN(ny))return -1;return(nx-ny)*-d*(c<2?-1:1)*-1});rows.forEach(function(r){tb.tBodies[0].appendChild(r)})}});
var ca=document.getElementById('pickA');if(ca){var sel=[null,null];
function draw(){var a=sel[0],b=sel[1],el=document.getElementById('out');if(!a||!b){el.innerHTML='<p>Pick two items of the same type to compare.</p>';return}
if(a[0]!==b[0]){el.innerHTML='<p>Pick two items of the same type (for example two weapons).</p>';return}
var h='<div class="tablewrap"><table><tr><th class="l">Stat</th><th>'+a[1].name+'</th><th>'+b[1].name+'</th></tr>';
COLS[a[0]].forEach(function(c){var x=a[1][c[0]],y=b[1][c[0]];var lowGood=(c[0]==='Weight'||c[0]==='UnhappyChange'||c[0]==='HungerChange'||c[0]==='ThirstChange');var wx=x!=null&&y!=null&&x!==y&&(lowGood?x<y:x>y),wy=x!=null&&y!=null&&x!==y&&(lowGood?y<x:y>x);h+='<tr><td class="l">'+c[1]+'</td><td class="'+(wx?'win':'')+'">'+(x==null?'–':x)+'</td><td class="'+(wy?'win':'')+'">'+(y==null?'–':y)+'</td></tr>'});
el.innerHTML=h+'</table></div><p style="color:#a2a9ad;font-size:14px">Green marks the better value. For weight and hunger/thirst/unhappiness, lower numbers are shown as better.</p>'}
[['pickA','resA',0],['pickB','resB',1]].forEach(function(p){wire(document.getElementById(p[0]),document.getElementById(p[1]),function(x){sel[p[2]]=x;document.getElementById(p[0]).value=x[1].name;draw()})});draw()}
})();
