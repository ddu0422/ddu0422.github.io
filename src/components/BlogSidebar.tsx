import type {Post} from '@/lib/content/loader';
import {site} from '@/lib/site';
import {SidebarTrends} from './SidebarTrends';

type SidebarPost=Pick<Post,'category'|'publishedAt'>;

export function BlogSidebar({posts}:{posts:readonly SidebarPost[]}){
 return <aside className="blog-sidebar">
  <div className="blog-author">
   <div className="author-avatar" aria-hidden="true">두호</div>
   <strong>{site.name}</strong>
   <blockquote className="author-motto">“문제를 발견하면<br/>해결할 때까지 파고듭니다.”</blockquote>
  </div>
  <SidebarTrends posts={posts.map(({category,publishedAt})=>({category,publishedAt}))} renderedAt={Date.now()}/>
  <div className="sidebar-section">
   <h2>다른 공간</h2>
   <a href={site.github}>GitHub ↗</a>
   <a href={site.linkedin}>LinkedIn ↗</a>
  </div>
 </aside>;
}
