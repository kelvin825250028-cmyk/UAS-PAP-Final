import Reveal from '../components/common/Reveal';
import SectionHeading from '../components/common/SectionHeading';
import BannerHalaman from '../components/our-yachts/BannerHalaman';
import { daftarDetailDestinasi, spesifikasiDetail } from '../data/detailDestinasi';

// Halaman "Destination Details": kartu horizontal (foto kiri, info kanan), 2 kolom x 3 baris.
function DestinationDetails() {
  return (
    <>
      <BannerHalaman judul="Destinations Details" />
      <section className="section-pad">
        <div className="container">
          <SectionHeading label="Book Today" judul="Yacht & Boats For All Seasons" />
          <div className="row g-4 detail-grid">
            {daftarDetailDestinasi.map((item) => (
              <Reveal animasi="fadeIn" className="col-lg-6" key={item.nama}>
                <div className="detail-kartu">
                  <div className="detail-foto">
                    <img src={item.gambar} alt={item.nama} />
                  </div>
                  <div className="detail-info">
                    <div className="detail-atas">
                      <span>{item.lokasi}</span>
                      <span><i className="bi bi-star-fill"></i>{item.rating}</span>
                    </div>
                    <h5>{item.nama}</h5>
                    <p className="detail-spek">{spesifikasiDetail}</p>
                    <p className="detail-harga">{item.harga}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default DestinationDetails;
