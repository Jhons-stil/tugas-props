import Footer from "./component/Footer/Footer"
import Header from "./component/Header/Header"
import Product from "./component/product/Product"
import Profile from "./component/Profile/Profile"


function App() {
return (
    <>
      <Header />
      <Profile nama="Haikal" alamat={"Kota Sukabumi"} Hobi={"Sholawatan"} umur={19} />
      <h1>Manfaat PerpusDig</h1>
      <ul>
        <li>Tersedia ribuan buku, majalah, dan koran dari penerbit terkemuka.</li>
        <li>Menjadi media pembelajaran jarak jauh.</li>
        <li>Meningkatkan poin akreditasi sekolah.</li>
        <li>Sarana rekreasi sekaligus informasi bagi siswa dan staf pengajar.</li>
      </ul>
      <h1>Daftar Buku :</h1>
      <Product gambar="./images/images.jpeg" judul={"Pulang"} pengarang={"Tere Liye"} penerbit={"Republika"}/>
      <Product gambar="./images/alam.jpg" judul={"Konspirasi Alam Semesta"} pengarang={"Fiersa Besari"} penerbit={"Mediakita"}/>
      <Product gambar={"./images/Laskar_Pelangi.jpg"} judul={"Laskar Pelangi"} pengarang={"Andrea Hirata"} penerbit={"Bentang Pustaka"}/>
      <Footer nama="Haikal Hakam" />
    </>
  )
}

export default App
