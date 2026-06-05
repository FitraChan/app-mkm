const numberFormat = (value) =>
    new Intl.NumberFormat('Rp', {
        style: 'currency',
        currency: 'IDR'
    }).format(value);

export default numberFormat;