const Product = ({judul, penerbit, pengarang, gambar}) => {
    return(
        <div>
            <h3>{judul}</h3>
            <img src={gambar} alt="" />
            <ul>
                <li>Judul : {judul}</li>
                <li>Pengarang : {pengarang}</li>
                <li>Penerbit : {penerbit}</li>
            </ul>
            <button>Lihat Buku</button>
        </div>
    )
};

export default Product