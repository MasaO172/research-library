// Pure citation calculations. The Word adapter only handles document I/O.
export const SINGLE='RL-CIT-', GROUP='RL-GRP-', BIB='RL-BIB-1';
export const isCitation=tag=>typeof tag==='string'&&(tag.startsWith(SINGLE)||tag.startsWith(GROUP));
export const keyPattern=/^[a-f0-9]{32}$/i;
export const normalText=value=>String(value??'').replace(/[\u200b\u200c\u200d\ufeff\u0007]/g,'').replace(/\s/g,'').replace(/[−—]/g,'–');
export function emptyCitation(text){return /^[\[\](),，、–\-]*$/.test(normalText(text));}
export function numberText(text){return /^(?:\[\d+(?:[,–-]\d+)*\]|\d+(?:[,–-]\d+)*)$/.test(normalText(text));}
export function groupKeys(tag,groups){if(tag.startsWith(SINGLE)){const k=tag.slice(SINGLE.length);if(!keyPattern.test(k))throw Error('旧引用のIDが不正です');return [k];}const g=groups.get(tag.slice(GROUP.length));if(!g||!g.keys.length)throw Error('引用グループの管理情報がありません。元のWord文書を確認してください');return g.keys;}
export function formatNumbers(values,{mode='bracket',compress=true}={}){const nums=[...new Set(values)].sort((a,b)=>a-b),parts=[];for(let i=0;i<nums.length;){let j=i;while(j+1<nums.length&&nums[j+1]===nums[j]+1)j++;if(compress&&j-i>=2){parts.push(nums[i]+'–'+nums[j]);i=j+1;}else{parts.push(String(nums[i]));i++;}}const body=parts.join(', ');return mode==='super'?body:'['+body+']';}
export function planCitations(ordered,groups,refs,options){const numbers=new Map(),entries=[];for(const c of ordered){const keys=groupKeys(c.tag,groups);for(const k of keys){if(!refs.has(k))throw Error('既存引用の書誌情報が不足しています。元の文献リストを読み込んでください');if(!numbers.has(k))numbers.set(k,numbers.size+1);}entries.push({control:c,keys,text:formatNumbers(keys.map(k=>numbers.get(k)),options)});}return {numbers,entries};}
export function changedCitation(text,last){return !!last&&normalText(text)!==normalText(last);}
export function safeFont(source){const out={};if(typeof source?.name==='string'&&source.name.trim()&&!/^mixed$/i.test(source.name))out.name=source.name;if(Number.isFinite(source?.size)&&source.size>0)out.size=source.size;if(typeof source?.color==='string'&&source.color.trim()&&!/^mixed$/i.test(source.color))out.color=source.color;return out;}
export function bibliographyText(numbers,refs,line){return ['References',...[...numbers].map(([k,n])=>n+'. '+line(refs.get(k)))].join('\n');}
