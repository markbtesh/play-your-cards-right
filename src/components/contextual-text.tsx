import {contextualLinks} from '@/lib/connections';
// The caller owns one set per article so repeated terms are linked only once.
export function contextualText(text:string,current:string,used:Set<string>){
 const candidates=contextualLinks.filter(l=>l.href!==`/learn/${current}/`&&!used.has(l.href)).map(l=>({...l,index:text.toLowerCase().indexOf(l.phrase)})).filter(l=>l.index>=0).sort((a,b)=>a.index-b.index);
 const selected:typeof candidates=[];for(const l of candidates){if(selected.length===2||used.size+selected.length>=6)break;if(!selected.some(s=>l.index<s.index+s.phrase.length&&l.index+l.phrase.length>s.index))selected.push(l);}
 let pos=0;const parts:React.ReactNode[]=[];for(const l of selected){parts.push(text.slice(pos,l.index));parts.push(<a key={l.index} className="connected-inline" href={l.href}>{text.slice(l.index,l.index+l.phrase.length)}</a>);pos=l.index+l.phrase.length;used.add(l.href);}parts.push(text.slice(pos));return parts;
}
