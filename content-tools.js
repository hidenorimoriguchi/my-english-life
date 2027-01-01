/* Original practice content builder. Unit IDs and order are stable. */
(()=>{const D=window.DATA;
const unit=(u)=>{
let n=D.qs.filter(q=>q.unit===u).length;
const add=(lesson,skill,kind,prompt,answers,options,explain,extra={})=>{const q={id:u+'-'+String(++n).padStart(3,'0'),unit:u,lesson,skill,kind,prompt,answers:Array.isArray(answers)?answers:[answers],options:options||[],explain,...extra};D.qs.push(q);return q};
const choice=(lesson,skill,rows)=>rows.forEach(([p,a,b,c,d,e])=>add(lesson,skill,'choice',p,a,[a,b,c,d],e));
return {
vocab:(lesson,rows)=>rows.forEach(([en,ja,a,b,c,example])=>add(lesson,'語彙','choice','「'+ja+'」に合う英語は？',en,[en,a,b,c],en+' は「'+ja+'」という意味です。例：'+example,{speak:en})),
gram:(lesson,rows)=>choice(lesson,'文法',rows),
read:(lesson,rows)=>choice(lesson,'読解・生活',rows),
listen:(lesson,rows)=>rows.forEach(([p,audio,a,b,c,d,e])=>add(lesson,'リスニング','listen',p,a,[a,b,c,d],e,{audio})),
write:(lesson,rows)=>rows.forEach(([p,a,e],i)=>add(lesson,'英作文',i%2?'order':'text',p,a,[],e)),
pron:(lesson,rows)=>choice(lesson,'発音・音節',rows),
};
};
window.CONTENT={unit,D};
})();
