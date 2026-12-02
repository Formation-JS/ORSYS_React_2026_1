import { Product } from '@/services/product.service';

type ProductListProps = {
  products: Product[];
}
export default function ProductList({products} : ProductListProps) {

  return (
    <ul>
      {products.map(
        product => <li key={product.id}>{product.name} {product.price}</li>
      )}
    </ul>
  )
}
