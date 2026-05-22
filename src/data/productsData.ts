export let products = [
  {
    id: '1',
    name: 'Arroz Camil 5kg',
    barcode: '123456',
    quantity: 10,
    expirationDate: '10/05/2026',
  },
  {
    id: '2',
    name: 'Açúcar União 1kg',
    barcode: '654321',
    quantity: 5,
    expirationDate: '25/05/2026',
  },
];

export const addProduct = (product: any) => {
  products.push(product);
};