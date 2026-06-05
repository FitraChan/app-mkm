const tanggalSaatIni = () => {
    const arrbulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
    const date = new Date();
    const tanggal = date.getDate();
    const bulan = date.getMonth();
    const tahun = date.getFullYear();
    return tanggal+" "+arrbulan[bulan]+" "+tahun;
}

export default tanggalSaatIni();