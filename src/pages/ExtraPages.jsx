import Reveal from '../components/common/Reveal';
import { blogs } from '../data/artikel';

const banner = 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=2000';
function PageBanner({ title }) {
  return <section className="page-banner" style={{ backgroundImage: `url('${banner}')` }}><div className="container text-center page-banner-content"><span className="label-script">Explore with Tripzap</span><h1>{title}</h1><p className="page-breadcrumb">Home <i className="bi bi-chevron-right" /> {title}</p></div></section>;
}

export function BlogPage() {
  return <><PageBanner title="Blog Grid"/><section className="section-pad"><div className="container"><div className="text-center mb-5"><span className="label-script">Blogs & News</span><h2 className="section-title">Our Latest News Feed</h2></div><div className="row g-4">{blogs.map((b,i)=><Reveal key={b.title} animasi="fadeIn" className="col-lg-4 col-md-6"><article className="extra-blog-card"><div className="extra-blog-image"><img src={b.image} alt={b.title}/></div><div className="p-4"><small><i className="bi bi-calendar3 me-2"/>November {12+i}, 2026 <span className="mx-2">•</span> Boat Trip</small><h3>{b.title}</h3><p>Discover stories, travel inspiration, and the latest news from the world of yacht charter.</p><a href="#contact">Read More <i className="bi bi-arrow-right"/></a></div></article></Reveal>)}</div></div></section></>;
}
