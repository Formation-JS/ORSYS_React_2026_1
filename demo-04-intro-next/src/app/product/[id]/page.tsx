import { getProductById } from '@/services/product.service';
import { notFound } from 'next/navigation';


// /product/:id
export default async function ProductDetailPage({ params }: { params: Promise<{ id: string; }>; }) {

  const id = parseInt((await params).id)
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <h1 className='text-4xl'>Demo Next JS</h1>
      <p>{product.name}</p>
      <p>{product.price}</p>
    </>
  );
}