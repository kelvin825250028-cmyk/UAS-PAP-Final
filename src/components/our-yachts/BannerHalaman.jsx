import LinkHome from '../common/LinkHome';
import Reveal from '../common/Reveal';

const gambarBanner = 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=2070';

// Banner atas: judul + breadcrumb (Home > judul), muncul dengan fade in.
// Dipakai oleh Our Yachts, Popular Destinations, Destination Details, dan Contact.
function BannerHalaman({ judul = 'Our Yachts' }) {
  return (
    <section className="page-banner" style={{ backgroundImage: `url('${gambarBanner}')` }}>
      <Reveal animasi="fadeIn" className="container text-center page-banner-content">
        <h1>{judul}</h1>
        <p className="page-breadcrumb">
          <LinkHome>Home</LinkHome>
          <i className="bi bi-chevron-right"></i>
          <span>{judul}</span>
        </p>
      </Reveal>
    </section>
  );
}

export default BannerHalaman;
