const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const calc = require('node:vm').runInNewContext(html.split('<script id="engine">')[1].split('</script>')[0]+';calculate');
const base={balance:10000,risk:1,entry:2650,stop:2645,target:2662.5,fee:0,tick:0.01,value:1,step:0.01,min:0.01};
const run=(options={},side=false)=>calc({...base,...options},side);
assert.equal(run().lots,20000000n);
assert.equal(run().gain,250n*10n**16n);
assert.equal(run({stop:2655,target:2637.5},true).lots,20000000n);
assert.equal(run({fee:7}).lots,19000000n);
assert.equal(run({risk:'0,5'}).lots,10000000n);
for(const c of [{step:0},{risk:101},{stop:2650},{target:2600},{value:0},{entry:'bad'},{min:1},{stop:2645.001},{fee:1250}])assert.throws(()=>run(c));
for(let i=1;i<=1000;i++){
 const r=run({fee:i/10,risk:(1+i/100).toFixed(2)});
 assert(r.loss<=r.budget);
 assert(r.loss*(r.lots+1000000n)>r.budget*r.lots);
}
console.log('All checks passed');
