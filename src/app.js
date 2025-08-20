document.addEventListener("alpine:init", () => {
  Alpine.data("products", () => ({
    items: [
      { id: 1, nama: "Hamburger", img: "1.jpg", price: 10000 },
      { id: 1, nama: "Mie Jebew", img: "2.jpg", price: 10000 },
      { id: 1, nama: "Spagethi", img: "3.jpg", price: 10000 },
      { id: 1, nama: "Nasi Ayam Geprek", img: "4.jpg", price: 25000 },
      { id: 1, nama: "Nasi Ayam Bakar", img: "5.jpg", price: 25000 },
      { id: 1, nama: "Nasi Goreng", img: "6.jpg", price: 20000 },
      { id: 1, nama: "Udang Keju", img: "7.jpg", price: 20000 },
      { id: 1, nama: "Udang Rambutan", img: "8.jpg", price: 20000 },
      { id: 1, nama: "Roti Bakar", img: "9.jpg", price: 25000 },
      { id: 1, nama: "Cireng Ayam Suir", img: "10.jpg", price: 20000 },
      { id: 1, nama: "Bakso", img: "11.jpg", price: 15000 },
      { id: 1, nama: "Dimsam", img: "12.jpg", price: 30000 },
      { id: 1, nama: "Nasi ayam bakar paha", img: "13.jpg", price: 20000 },
      { id: 1, nama: "Pisang Keju", img: "14.jpg", price: 15000 },
      { id: 1, nama: "Sosis Bakar", img: "15.jpg", price: 25000 },
      { id: 1, nama: "Lumpia Basah", img: "16.jpg", price: 15000 },
      { id: 1, nama: "Es Kelapa Muda", img: "17.jpg", price: 10000 },
      { id: 1, nama: "Es Teh manis", img: "18.jpg", price: 5000 },
      { id: 1, nama: "Es coppe", img: "19.jpg", price: 15000 },
      { id: 1, nama: "Juice", img: "20.jpg", price: 15000 },
      { id: 1, nama: "Es Jeruk", img: "21.jpg", price: 15000 },
      { id: 1, nama: "Pop Ice", img: "22.jpg", price: 8000 },
      { id: 1, nama: "Es Cingcau", img: "23.jpg", price: 15000 },
      { id: 1, nama: "Es Doger", img: "24.jpg", price: 15000 },
      { id: 1, nama: "Es Campur", img: "25.jpg", price: 20000 },
    ],
  }));
});

// konversi ke rupiah
const rupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
};
