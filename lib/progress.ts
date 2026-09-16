export type LearningRecord={grade:1|2;runs:number;lastPlayed:number};
export type Progress={done:number[];records:Record<number,LearningRecord>};
export function readProgress(raw:string|null,legacy:string|null):Progress{
 const valid=(v:unknown):v is number=>Number.isInteger(v)&&Number(v)>=0&&Number(v)<30;
 const result:Progress={done:[],records:{}};
 try{const d=raw?JSON.parse(raw):null;if(d&&Array.isArray(d.done)){
 result.done=[...new Set<number>(d.done.filter(valid))];
 for(const n of result.done){const r=d.records?.[n];result.records[n]={grade:r?.grade===2?2:1,runs:Number.isInteger(r?.runs)&&r.runs>0?Math.min(r.runs,9999):1,lastPlayed:Number.isFinite(r?.lastPlayed)&&r.lastPlayed>0?r.lastPlayed:0};}return result;
 }}catch{/* Recover the prior edition if newer local data was interrupted. */}
 try{const a=JSON.parse(legacy||'[]');if(Array.isArray(a)){result.done=[...new Set<number>(a.filter((n)=>valid(n)&&n<3))];for(const n of result.done)result.records[n]={grade:1,runs:1,lastPlayed:0};}}catch{}
 return result;
}
export function recordCompletion(progress:Progress,level:number,independent:boolean,now:number):Progress{
 if(!Number.isInteger(level)||level<0||level>=30)throw Error('Unknown lesson');
 const previous=progress.records[level];return {done:[...new Set([...progress.done,level])],records:{...progress.records,[level]:{grade:previous?.grade===2||independent?2:1,runs:(previous?.runs||0)+1,lastPlayed:now}}};
}
