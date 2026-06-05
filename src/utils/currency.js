const rupiah = (value) => {
  return   new Intl.NumberFormat('Rp', {
    style: 'currency',
    currency: 'IDR'
  }).format(value);
}
export { rupiah };
