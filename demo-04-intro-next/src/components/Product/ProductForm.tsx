'use client';
import { addProductAction } from '@/actions/product.action';

 
// Directive pour que le composant soit de type "client"
// → Utiliser les events : onClick, onSubmit, ...
// → Utilisation des hooks 

export default function ProductForm() {

  return (
    <form action={addProductAction}>
      <button type='submit'>Ajouter</button>
    </form>
  )
}