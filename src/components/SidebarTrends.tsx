'use client';
import {useSyncExternalStore} from 'react';
import type {Post} from '@/lib/content/loader';
import {postTimestamp} from '@/lib/date';
import {blogCategories} from '@/lib/site';

const publicationMonth=new Intl.DateTimeFormat('ko-KR',{
 year:'numeric',
 month:'numeric',
 timeZone:'Asia/Seoul',
});

function monthIndex(timestamp:number){
 const parts=publicationMonth.formatToParts(timestamp);
 const year=Number(parts.find(part=>part.type==='year')?.value);
 const month=Number(parts.find(part=>part.type==='month')?.value);
 return year*12+month-1;
}

function monthLabel(month:number){
 return `${Math.floor(month/12)}년 ${month%12+1}월`;
}

function subscribeToMonth(notify:()=>void){
 const timer=window.setInterval(notify,60_000);
 window.addEventListener('focus',notify);
 return ()=>{
  window.clearInterval(timer);
  window.removeEventListener('focus',notify);
 };
}

const getCurrentMonth=()=>monthIndex(Date.now());

export function SidebarTrends({posts,renderedAt}:{
 posts:readonly Pick<Post,'category'|'publishedAt'>[];
 renderedAt:number;
}){
 const currentMonth=useSyncExternalStore(subscribeToMonth,getCurrentMonth,()=>monthIndex(renderedAt));
 const months=Array.from({length:6},(_,index)=>currentMonth-5+index);
 const categories=blogCategories.map(({name})=>{
  const entries=posts.filter(post=>post.category===name);
  const publicationMonths=entries.flatMap(({publishedAt})=>publishedAt?[monthIndex(postTimestamp(publishedAt))]:[]);
  return {name,total:entries.length,monthly:months.map(month=>publicationMonths.filter(entry=>entry===month).length)};
 });
 const maxMonthlyCount=Math.max(1,...categories.flatMap(category=>category.monthly));

 return <section className="sidebar-section sidebar-trends" aria-labelledby="sidebar-trends-heading">
  <h2 id="sidebar-trends-heading">카테고리별 발행 추이</h2>
  <div className="sidebar-trends-columns" aria-hidden="true">
   <span>전체 글</span>
  </div>
  <ul role="list">
   {categories.map(({name,total,monthly})=>{
    const labels=monthly.map((count,index)=>`${monthLabel(months[index])} ${count}편`);
    return <li key={name}>
     <span>{name}</span>
     <span className="sidebar-trends-bars" role="img" aria-label={labels.join(', ')}>
      {monthly.map((count,index)=><span key={months[index]} title={labels[index]}>
       <span style={{height:`${count/maxMonthlyCount*100}%`}}/>
      </span>)}
     </span>
     <span className="sidebar-trends-total"><span className="sidebar-trends-total-label">전체 공개 글 </span>{total}편</span>
    </li>;
   })}
  </ul>
  <div className="sidebar-trends-axis" aria-hidden="true">
   <div className="sidebar-trends-months">
    {months.map(month=><span key={month}>{month%12+1}</span>)}
   </div>
  </div>
 </section>;
}
