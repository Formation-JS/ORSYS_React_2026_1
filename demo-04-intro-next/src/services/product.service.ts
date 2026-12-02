import { connection } from 'next/server';

export type Product = {
  id: number;
  name: string;
  price: number;
}

let nextId = 1;
const products : Product[]= [];

export async function addProduct(data: Omit<Product, 'id'>) : Promise<void> {
  connection();

  const product = { ...data, id: nextId };
  nextId++;
  products.push(product);
}

export async function getProducts() : Promise<Product[]> {
  connection();

  return structuredClone(products);
}

export async function getProductById(id: number) : Promise<Product | null> {
  connection();

  return products.find(p => p.id === id) ?? null;
}