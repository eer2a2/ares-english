/* Ares English — Parça parça kur (v96)
   İngilizce bir cümleyi, konuşurken art arda söylenen 2–5 parçaya böler: başlangıç kalıbı + geri kalanı.
   ARES_PARCA('I have to get up early tomorrow.') → ['I have to','get up','early','tomorrow'] */
(function(){
// Uzun olan önce denenir. Bunlar bölünmez, cümlenin başında tek parça gelir.
const OPEN=["i’d like to","i’d love to","i would like to","i’m going to","i’m looking for","i’m here to","i’m here for","i need to","i have to","i want to","i used to","i didn’t mean to","i didn’t want to","i don’t want to","i can’t","i can","i could","i’ll have","i’ll","i will","i’ve lost","i’ve got","i’ve","i think","i hope","i don’t","i didn’t","i really","i just","i’m afraid","i’m sorry","i’m","would you like to","would you like","do you want to","do you want","do you have","do you remember","can you","can i","could you","could i","could we","may i","let’s","let me","is there","are there","are the","is it","is the","is this","are we","did you","will you","have you","how much is","how much are","how much","how many","how long","how about","how was","how is","how do i","when can i","when will i","when is","where can i","where is","where’s","where do","what time","what is","what does","what did you","what do you","which one","it won’t","it doesn’t","it isn’t","it makes","it stopped","it was","it’s","that’s","there’s","there is","this is","we have","we had","we’re","you’re","you should","you’ll","you can","my name is"].map(x=>x.split(' ')).sort((a,b)=>b.length-a.length);
// Bu kelimeler yeni bir parça başlatır.
const CUT=new Set("at in on for to with without from of because but and so if when until before after about through by near next tomorrow tonight today yesterday now please again later early every right more this that".split(' '));
const GLUE=new Set("a an the my your his her our their some any no two three four five six very really too so at in on for to with without from of about through by near next every more this that and but if when because until before after".split(' '));  // parça bununla bitmez
const PAIR=new Set(["turn down","turn off","get up","wake up","come up","came up","look for","looking for","going to","have to","a lot","lot of","kind of","part of","glass of","cup of","bottle of","right now","next to","in front","front of","first of","sick of","think about","talk about","sorry about","good at","allergic to","forward to","this evening","this morning","this weekend","this week","next week","next month","next time","at home","at least","as soon","so much","very much","too much","last night","right away","of course","excuse me","by card","by the","each other","more slowly","from here","so sorry","is it","go for","for it","to be","up to","that’s fine","get in","keep in","close to","used to","have a","one more","all day","all right","for now","about that"]);
const low=w=>w.toLowerCase().replace(/'/g,'’').replace(/[.,!?;:…"“”]/g,'');
function one(s){
  const w=s.split(/\s+/).filter(Boolean), l=w.map(low), out=[]; let i=0;
  const op=OPEN.find(o=>o.length<=w.length&&o.every((x,k)=>l[k]===x));
  if(op){ let n=op.length; if(n===w.length) n=0; else if(/,/.test(w.slice(0,n-1).join(' '))) n=0; else if(n===1&&w.length===2) n=0; if(n){ out.push(w.slice(0,n)); i=n; } }
  let cur=[];
  const push=()=>{ if(cur.length){ out.push(cur); cur=[]; } };
  // kalan kelime sayısı: bir sonraki kesme yerine kadar
  const rest=k=>{ let n=1; while(k+n<w.length&&!CUT.has(l[k+n])&&!/[,.!?;:]$/.test(w[k+n-1])) n++; return n; };
  for(;i<w.length;i++){
    const prev=cur.length?low(cur[cur.length-1]):'', joined=PAIR.has(prev+' '+l[i]);
    if(cur.length&&!joined&&!GLUE.has(prev)&&(CUT.has(l[i])||(cur.length>=3&&(rest(i)>1||cur.length>=4))||/[,.!?;:]$/.test(cur[cur.length-1]))) push();
    cur.push(w[i]);
  }
  push();
  // sonda kalan bağlayıcı ya da çok kısa tek harf öncekine katılır
  for(let k=out.length-1;k>0;k--) if(out[k].length===1&&GLUE.has(low(out[k][0]))&&k===out.length-1&&!/^(tomorrow|tonight|today|now|please|again|later|early)$/.test(low(out[k][0]))){ out[k-1]=out[k-1].concat(out[k]); out.splice(k,1); }
  return out;
}
window.ARES_PARCA=function(text){
  const sents=String(text||'').match(/[^.!?]+[.!?]*/g)||[]; let p=[];
  sents.forEach(s=>{ p=p.concat(one(s.trim())); });
  // en fazla 5 parça: en kısa komşuları birleştir (ilk parça korunur)
  while(p.length>5){ let b=1,m=99; for(let k=1;k<p.length-1;k++){ const n=p[k].length+p[k+1].length+(/[.!?]$/.test(p[k][p[k].length-1])?3:0); if(n<m){ m=n; b=k; } } p[b]=p[b].concat(p[b+1]); p.splice(b+1,1); }
  // çok kısa ve tek parça kalan cümle kelime kelime dizilir
  if(p.length===1&&p[0].length>=3&&p[0].length<=5) p=p[0].map(x=>[x]);
  return p.map(x=>x.join(' '));
};
})();
