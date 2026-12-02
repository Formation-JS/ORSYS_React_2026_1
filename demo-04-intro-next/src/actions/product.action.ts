'use server';
// Directive pour garentir qu'on est coté server

import { addProduct } from '@/services/product.service';
import { revalidatePath } from 'next/cache';

export const addProductAction = async (formData: FormData) => {

  await addProduct({ name: 'Demo', price: 42 });
  revalidatePath('/product');
};
