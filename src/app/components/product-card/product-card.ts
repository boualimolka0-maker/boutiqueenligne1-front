import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  OnDestroy,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Product } from '../../model/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard implements OnChanges, OnDestroy {

  @Input() product!: Product;

  @Output() edit = new EventEmitter<Product>();

  @Output() delete = new EventEmitter<number>();

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Produit modifié :', changes);
  }

  ngOnDestroy(): void {
    console.log('ProductCard détruit !');
  }

}