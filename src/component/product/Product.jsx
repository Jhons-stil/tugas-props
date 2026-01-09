import "./Product.css"
const Product = ({judul, penerbit, pengarang, gambar}) => {
    return(
        <div className="product">
            <h2>{judul}</h2>
            <img src={gambar} alt="" />
            <ul>
                <li>Judul : {judul}</li>
                <li>Pengarang : {pengarang}</li>
                <li>Penerbit : {penerbit}</li>
            </ul>
            <button className="btn">Lihat Buku</button>
        </div>
    )
};

export default Product