const find=s=>document.querySelector(s)
const filters=find('#states'),category=find('select'),query=find('input'),cards=find('#cards')
let status='All'
for(const name of ['All','Live','Local','Source','Planned']){
 const button=document.createElement('button')
 button.textContent=name
 button.onclick=()=>{status=name;render()}
 filters.append(button)
}
for(const name of ['Data','Product','AI','Tools'])category.add(new Option(name,name))
function render(){
 for(const b of filters.children)b.setAttribute('aria-pressed',b.textContent===status)
 const list=projects.filter(([name,cat,state,desc])=>(!category.value||category.value===cat)&&(status==='All'||status===state)&&[name,cat,desc].join(' ').toLowerCase().includes(query.value.trim().toLowerCase()))
 find('#count').textContent=list.length
 find('#library h2').firstChild.textContent=status==='All'?'All projects ':status==='Source'?'Public repositories ':status+' projects '
 cards.replaceChildren()
 for(const [title,cat,state,desc,slug] of list){
 const card=document.createElement('article')
 card.innerHTML='<div><small>'+cat.toUpperCase()+'</small><span class="'+state+'">'+state+'</span></div><h3>'+title+'</h3><p>'+desc+'</p>'
 if(slug)card.innerHTML+='<a href="https://github.com/banothsonu/'+slug+'">GitHub ↗</a>'
 else card.innerHTML+='<aside>'+(state==='Local'?'Local prototype · No public demo':'Project idea')+'</aside>'
 cards.append(card)
 }
 if(!list.length)cards.textContent='No matching projects. Clear the search or change your filters.'
}
query.oninput=category.onchange=render
render()
