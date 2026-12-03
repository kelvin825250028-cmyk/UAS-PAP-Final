import DestinationGrid from '../components/common/DestinationGrid';
import LinkHome from '../components/common/LinkHome';
import SectionHeading from '../components/common/SectionHeading';
import BannerHalaman from '../components/our-yachts/BannerHalaman';

// Halaman "Popular Destinations": banner + grid destinasi + tombol All Destinations.
function Destinations() {
  return (
    <>
      <BannerHalaman judul="Popular Destinations" />
      <section className="section-pad">
        <div className="container">
          <SectionHeading label="Places To Go" judul="The Perfect Destinations" />
          <DestinationGrid />
          <div className="text-center mt-5">
            <LinkHome className="btn btn-outline-cyan">All Destinations</LinkHome>
          </div>
        </div>
      </section>
    </>
  );
}

export default Destinations;
