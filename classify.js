// Local topic rules: title strong, abstract/summary secondary. Multiple labels allowed.
const rules=[
['糖尿病',/糖尿病|血糖|インスリン|\bdiabet\w*|\bglyc(?:em|aem)\w*|\binsulin\w*|\bhba1c\b|\bcgm\b/gi],
['肥満',/肥満|減量|肥満外科|\bobes\w*|\bbariatric\b|\bweight (?:loss|reduction|management)\b|\badiposity\b/gi],
['脂質代謝',/脂質異常|コレステロール|脂質代謝|\bdyslipid\w*|\bcholesterol\b|\bstatins?\b|\btriglycerides?\b|\blipoprotein\w*/gi],
['尿酸・痛風',/尿酸|痛風|\buric acid\b|\burate\b|\bgout\b|\bhyperuric\w*|\bfeua\b|\bxanthine oxid\w*/gi],
['甲状腺',/(?<!副)甲状腺|バセドウ|橋本病|\bthyroid\w*|\bthyrotox\w*|\bgraves\b|\bhashimoto\b/gi],
['副腎',/副腎|アルドステロン|コルチゾール|褐色細胞腫|\badrenal\w*|\baldosterone\b|\bcortisol\b|\bpheochromocytoma\b|\bcushing\b/gi],
['下垂体',/下垂体|先端巨大症|\bpituitar\w*|\bacromegaly\b|\bprolactin\w*|\bhypophys\w*/gi],
['骨・副甲状腺',/骨粗鬆症|副甲状腺|骨密度|骨代謝|\bparathyroid\w*|\bosteopor\w*|\bbone (?:density|metabolism|mineral)\b/gi],
['心血管',/心血管|動脈硬化|心不全|冠動脈|高血圧|\bcardiovascular\b|\batherosclero\w*|\barterial stiffness\b|\bcavi\b|\bheart failure\b|\bhypertension\b|\bcoronary\b/gi],
['腎臓',/腎機能|腎臓|腎症|腎不全|\bkidney\b|\brenal\b|\bnephropathy\b|\begfr\b|\bglomerular\b|\balbuminuria\b/gi],
['栄養',/栄養|食事療法|\bnutrition\w*|\bdietary\b|\bmalnutrition\b|\bcaloric restriction\b/gi],
['薬物療法',/薬物療法|薬剤|\bpharmacotherap\w*|\bdrug therapy\b|\bglp-1\b|\bsglt2\b|\btirzepatide\b|\bsemaglutide\b/gi],
['統計・研究方法',/統計学|研究方法|\bstatistical methods\b|\bpropensity score\b|\bcausal inference\b|\bstudy design\b|\bmeta-analysis methodology\b/gi],
['肝臓',/脂肪肝|肝疾患|\bliver\b|\bhepatic\b|\bmasld\b|\bnafld\b/gi],
['感染症',/感染症|結核|\binfectious disease\w*|\btuberculosis\b|\bsepsis\b/gi],
['性腺・生殖',/性腺|性ホルモン|不妊|\bhypogonad\w*|\binfertility\b|\breproductive\b/gi]];
const normalized=s=>String(s||'').normalize('NFKC').toLowerCase();
const hits=(s,rx)=>new Set([...s.matchAll(rx)].map(x=>x[0])).size;
export function classifyTopics(r,existing=[]){const title=normalized(r.title),text=normalized([r.summary,r.source].filter(Boolean).join(' ').slice(0,14000));const candidates=[];for(const [label,rx] of rules){const t=hits(title,rx),a=hits(text,rx);if(t||a>=2)candidates.push({label,score:t*5+a,reason:t?'タイトルに関連語':'抄録・要約に複数の関連語'})}for(const label of existing){const term=normalized(label);if(term.length<2||rules.some(x=>x[0]===label)||['その他','分野未設定'].includes(label))continue;if(title.includes(term)||text.includes(term))candidates.push({label,score:title.includes(term)?6:2,reason:'既存の分野名と一致'})}return candidates.sort((a,b)=>b.score-a.score||a.label.localeCompare(b.label,'ja')).slice(0,5);}
export function addTopics(r,existing=[]){return [...new Set([...(r.categories||[]),...classifyTopics(r,existing).map(x=>x.label)])]}
