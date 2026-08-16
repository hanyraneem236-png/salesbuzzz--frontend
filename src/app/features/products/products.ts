import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];


  newProduct = {
    name: '',
    price: 0,
    stockQuantity: 0
  };


  editingProduct: Product | null = null;


  patchProductData = {
    price: null as number | null,
    stockQuantity: null as number | null
  };

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }


  loadProducts(): void {
    this.productService.getProducts()
      .subscribe({
        next: products => {
          console.log('PRODUCTS RECEIVED:', products);
          this.products = products;
          this.cdr.detectChanges();
        },
        error: error => {
          console.error('ERROR LOADING PRODUCTS:', error);
        }
      });
  }

 
  createProduct(): void {

    if (!this.newProduct.name.trim()) {
      alert('Please enter a product name.');
      return;
    }

    this.productService.createProduct(this.newProduct)
      .subscribe({
        next: product => {
          console.log('PRODUCT CREATED:', product);

          alert('Product created successfully!');

          this.newProduct = {
            name: '',
            price: 0,
            stockQuantity: 0
          };

          this.loadProducts();
        },
        error: error => {
          console.error('ERROR CREATING PRODUCT:', error);
          alert('Failed to create product.');
        }
      });
  }


  startEdit(product: Product): void {
    this.editingProduct = {
      ...product
    };
  }

 
  updateProduct(): void {

    if (!this.editingProduct) {
      return;
    }

    this.productService.updateProduct(
      this.editingProduct.id,
      this.editingProduct
    )
      .subscribe({
        next: () => {
          console.log('PRODUCT UPDATED');

          alert('Product updated successfully!');

          this.editingProduct = null;

          this.loadProducts();
        },
        error: error => {
          console.error('ERROR UPDATING PRODUCT:', error);
          alert('Failed to update product.');
        }
      });
  }


  patchProduct(product: Product): void {

    const patchData: {
      price?: number;
      stockQuantity?: number;
    } = {};

  
    if (this.patchProductData.price !== null) {
      patchData.price = this.patchProductData.price;
    }

   
    if (this.patchProductData.stockQuantity !== null) {
      patchData.stockQuantity = this.patchProductData.stockQuantity;
    }

    
    if (Object.keys(patchData).length === 0) {
      alert('Enter a price or stock quantity to patch.');
      return;
    }

    console.log('PATCH DATA:', patchData);

    this.productService.patchProduct(
      product.id,
      patchData
    )
      .subscribe({
        next: () => {
          console.log('PRODUCT PATCHED');

          alert('Product patched successfully!');

          this.patchProductData = {
            price: null,
            stockQuantity: null
          };

          this.loadProducts();
        },
        error: error => {
          console.error('ERROR PATCHING PRODUCT:', error);
          alert('Failed to patch product.');
        }
      });
  }

  
  deleteProduct(product: Product): void {

    const confirmed = confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) {
      return;
    }

    this.productService.deleteProduct(product.id)
      .subscribe({
        next: () => {
          console.log('PRODUCT DELETED');

          alert('Product deleted successfully!');

          this.loadProducts();
        },
        error: error => {
          console.error('ERROR DELETING PRODUCT:', error);
          alert('Failed to delete product.');
        }
      });
  }

  
 
}