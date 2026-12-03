import { useState } from 'react';
import Reveal from '../components/common/Reveal';
import SectionHeading from '../components/common/SectionHeading';
import BannerHalaman from '../components/our-yachts/BannerHalaman';

const nilaiAwal = { nama: '', email: '', subjek: '', pesan: '' };

// Halaman "Contact": form di kiri, peta di kanan.
function Contact() {
  const [nilai, setNilai] = useState(nilaiAwal);
  const [terkirim, setTerkirim] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setNilai((lama) => ({ ...lama, [name]: value }));
    setTerkirim(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setNilai(nilaiAwal);
    setTerkirim(true);
  };

  return (
    <>
      <BannerHalaman judul="Contact" />
      <section className="section-pad">
        <div className="container">
          <SectionHeading label="Contact" judul="Send Your Message" />
          <Reveal animasi="fadeIn" className="row g-4 contact-layout align-items-center">
            <div className="col-lg-6">
              <h2 className="contact-judul">Contact form</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input className="contact-input" name="nama" placeholder="Name" value={nilai.nama} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <input className="contact-input" type="email" name="email" placeholder="Email" value={nilai.email} onChange={handleChange} required />
                  </div>
                  <div className="col-12">
                    <input className="contact-input" name="subjek" placeholder="Subject" value={nilai.subjek} onChange={handleChange} required />
                  </div>
                  <div className="col-12">
                    <textarea className="contact-input" name="pesan" rows="4" placeholder="Message" value={nilai.pesan} onChange={handleChange} required></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="contact-kirim">Submit Message</button>
                    {terkirim && <p className="contact-sukses">Thank you! Your message has been sent.</p>}
                  </div>
                </div>
              </form>
            </div>
            <div className="col-lg-6">
              <div className="contact-peta">
                <iframe
                  src="https://maps.google.com/maps?q=London%20Eye&t=&z=10&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="London Eye"
                ></iframe>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default Contact;
