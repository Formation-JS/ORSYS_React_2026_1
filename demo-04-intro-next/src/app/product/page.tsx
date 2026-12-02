import ProductForm from '@/components/Product/ProductForm';
import ProductList from '@/components/Product/ProductList';
import { getProducts } from '@/services/product.service';


// /product
export default async function ProductIndexPage() {

  const products = await getProducts();

  return (
    <>
      <h1 className='text-4xl'>Demo Next JS</h1>
      <h2 className='text-2xl mt-2'>Formulaire</h2>
      <ProductForm />

      <h2 className='text-2xl mt-2'>Liste</h2>
      <ProductList products={products} />
    </>
  )
}