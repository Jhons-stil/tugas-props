import Customer from "./component/Customer/Customer";
import Footer from "./component/Footer/Footer";
import Header from "./component/Header/Header";
import Navbar from "./component/Navbar/Navbar";
import Product from "./component/product/Product";
import Profile from "./component/Profile/Profile";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
     
        <Header />
        <Profile
          nama="Haikal"
          alamat={"Kota Sukabumi"}
          Hobi={"Sholawatan"}
          umur={19}
        />
     
      <Customer />
      <h1 className="daftarBuku">Daftar Buku :</h1>
      <div className="buku">
        <Product
          gambar="./images/images.jpeg"
          judul={"Pulang"}
          pengarang={"Tere Liye"}
          penerbit={"Republika"}
        />
        <Product
          gambar="./images/alam.jpg"
          judul={"Konspirasi Alam Semesta"}
          pengarang={"Fiersa Besari"}
          penerbit={"Mediakita"}
        />
        <Product
          gambar={"./images/Laskar_Pelangi.jpg"}
          judul={"Laskar Pelangi"}
          pengarang={"Andrea Hirata"}
          penerbit={"Bentang Pustaka"}
        />
      </div>
      <Footer nama="Haikal Hakam" />
    </>
  );
}

export default App;
