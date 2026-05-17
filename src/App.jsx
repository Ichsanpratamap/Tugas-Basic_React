import "./App.css";

function App() {

  // Biodata
  const nama = "Ichsan Pratama Putra";
  const pekerjaan = "Pengadministrasi Perkantoran";
  const tanggalLahir = "2000-10-13";

  // Function cek zodiac
  const cekZodiac = () => {

    const tanggal = new Date(tanggalLahir);

    const hari = tanggal.getDate();
    const bulan = tanggal.getMonth() + 1;

    let zodiac = "";

    if ((bulan === 1 && hari >= 20) || (bulan === 2 && hari <= 18)) {
      zodiac = "Aquarius";
    } 
    else if ((bulan === 2 && hari >= 19) || (bulan === 3 && hari <= 20)) {
      zodiac = "Pisces";
    } 
    else if ((bulan === 3 && hari >= 21) || (bulan === 4 && hari <= 19)) {
      zodiac = "Aries";
    } 
    else if ((bulan === 4 && hari >= 20) || (bulan === 5 && hari <= 20)) {
      zodiac = "Taurus";
    } 
    else if ((bulan === 5 && hari >= 21) || (bulan === 6 && hari <= 20)) {
      zodiac = "Gemini";
    } 
    else if ((bulan === 6 && hari >= 21) || (bulan === 7 && hari <= 22)) {
      zodiac = "Cancer";
    } 
    else if ((bulan === 7 && hari >= 23) || (bulan === 8 && hari <= 22)) {
      zodiac = "Leo";
    } 
    else if ((bulan === 8 && hari >= 23) || (bulan === 9 && hari <= 22)) {
      zodiac = "Virgo";
    } 
    else if ((bulan === 9 && hari >= 23) || (bulan === 10 && hari <= 22)) {
      zodiac = "Libra";
    } 
    else if ((bulan === 10 && hari >= 23) || (bulan === 11 && hari <= 21)) {
      zodiac = "Scorpio";
    } 
    else if ((bulan === 11 && hari >= 22) || (bulan === 12 && hari <= 21)) {
      zodiac = "Sagitarius";
    } 
    else {
      zodiac = "Capricorn";
    }

    alert(`Zodiac kamu adalah ${zodiac}`);
  };

  return (
    <div className="container">

      <h1>Perkenalan Diri</h1>

      <div className="card">
        <p><b>Nama:</b> {nama}</p>
        <p><b>Pekerjaan:</b> {pekerjaan}</p>
        <p><b>Tanggal Lahir:</b> {tanggalLahir}</p>

        <button onClick={cekZodiac}>
          Cek Zodiac
        </button>
      </div>

      <div className="film">
        <h2>Film Favorite</h2>

        <ul>
          <li>Rambo 1</li>
          <img 
            src="https://m.media-amazon.com/images/M/MV5BYzc4ZmQ5YzEtYTQzYy00ZDdiLWI2NmQtZTA3MzM1ZGIyYmUzXkEyXkFqcGc@._V1_.jpg"
            alt="gambar"
            width="300"
          />

          <li>Rambo 2</li>
          <img 
            src="https://m.media-amazon.com/images/M/MV5BNTNiMzUyZjQtY2RlOS00MjIxLWFlMjAtNjI1NjkzY2JjN2M3XkEyXkFqcGc@._V1_.jpg"
            alt="gambar"
            width="300"
          />
          <li>Expendables 3</li>
          <img 
            src="https://upload.wikimedia.org/wikipedia/id/5/55/Expendables_3_poster.jpg"
            alt="gambar"
            width="300"
          />
        </ul>
      </div>

    </div>
  );
}

export default App;