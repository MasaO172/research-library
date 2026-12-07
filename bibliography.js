// Shared by web library and Word. No fabricated author names or journal abbreviations.
export const bibFields=['title','authors','journal','journalAbbr','year','volume','issue','pages','doi','pmid','bibSource'];
const str=v=>String(v??'').trim();
const period=v=>str(v).replace(/\.+$/,'')+'.';
export function referenceLine(r){const parts=[];for(const v of [r.authors,r.title,r.journalAbbr||r.journal])if(str(v))parts.push(period(v));const y=str(r.year),v=str(r.volume),i=str(r.issue).replace(/^\((.*)\)$/,'$1'),p=str(r.pages);const vi=v+(i?'('+i+')':'');const loc=(y||'')+(vi?(y?';':'')+vi:'')+(p?(y||vi?':':'')+p:'');if(loc)parts.push(period(loc));if(str(r.doi))parts.push('doi: '+str(r.doi).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'').replace(/^doi:\s*/i,''));return parts.join(' ')}
export function missingBib(r){return ['authors','title','journalAbbr','year','volume','issue','pages','doi'].filter(k=>!str(r[k])).concat(/\bet\s+al\b/i.test(str(r.authors))?['著者省略']:[])}
