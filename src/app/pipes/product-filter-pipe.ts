import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../model/product';

@Pipe({
  name: 'productFilter',
  standalone: true
})
export class ProductFilterPipe implements PipeTransform {

  transform(products: Product[], searchText: string): Product[] {
    if (!searchText) {
      return products;
    }

    return products.filter(product =>
      product.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }
}