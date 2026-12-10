import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../model/product';

@Pipe({
  name: 'productSort',
  standalone: true
})
export class ProductSortPipe implements PipeTransform {

  transform(products: Product[], order: string): Product[] {

    if (!products) {
      return [];
    }

    const sortedProducts = [...products];

    if (order === 'asc') {
      return sortedProducts.sort((a, b) => a.price - b.price);
    }

    if (order === 'desc') {
      return sortedProducts.sort((a, b) => b.price - a.price);
    }

    return products;
  }
}