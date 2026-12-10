import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../model/product';
import { ProductService } from '../../service/product';
import { ProductFilterPipe } from '../../pipes/product-filter-pipe';
import { ProductSortPipe } from '../../pipes/product-sort-pipe';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  standalone: true,
imports: [
  CommonModule,
  FormsModule,
  ProductFilterPipe,
  ProductSortPipe,
  ProductCard
],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  products: Product[] = [];
  errorMessage = '';
  loading = false;
  selectedProduct: Product | null = null;
  searchText = '';
  sortOrder = '';


  newProduct: Product = {
  name: '',
  description: '',
  price: 0,
  quantity: 0
};

showAddForm = false;

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getAllProducts().subscribe({
      next: (data) => {
        console.log('Produits reçus:', data);

        this.products = data;
        this.loading = false;

        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Erreur:', error);

        this.errorMessage = 'Impossible de charger les produits.';
        this.loading = false;

        this.cdr.markForCheck();
      }
    });
  }

deleteProduct(id: number): void {
  if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products = this.products.filter(
          product => product.id !== id
        );

        alert('Produit supprimé avec succès !');
      },
      error: (error) => {
        console.error('Erreur suppression:', error);
        alert('Erreur lors de la suppression du produit.');
      }
    });
  }
}
editProduct(product: Product): void {
  this.selectedProduct = { ...product };
}

updateProduct(): void {
  if (!this.selectedProduct || this.selectedProduct.id === undefined) {
    return;
  }

  const id = this.selectedProduct.id;

  this.productService.updateProduct(id, this.selectedProduct).subscribe({
    next: (updatedProduct) => {
      this.products = this.products.map(product =>
        product.id === id ? updatedProduct : product
      );

      this.selectedProduct = null;
      alert('Produit modifié avec succès !');
    },
    error: (error) => {
      console.error('Erreur modification:', error);
      alert('Erreur lors de la modification.');
    }
  });
}

addProduct(): void {

  if (!this.newProduct.name.trim()) {
    alert('Le nom du produit est obligatoire !');
    return;
  }

  if (this.newProduct.price <= 0) {
    alert('Le prix doit être supérieur à 0 !');
    return;
  }

  if (this.newProduct.quantity < 0) {
    alert('La quantité ne peut pas être négative !');
    return;
  }

  this.productService.addProduct(this.newProduct).subscribe({
    next: (product) => {
      this.products.push(product);

      this.newProduct = {
        name: '',
        description: '',
        price: 0,
        quantity: 0
      };

      this.showAddForm = false;
      alert('Produit ajouté avec succès !');
    },
    error: (error) => {
      console.error('Erreur ajout:', error);
      alert("Erreur lors de l'ajout du produit.");
    }
  });
}

}
