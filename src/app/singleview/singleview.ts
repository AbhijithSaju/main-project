import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../apiservice';

@Component({
  selector: 'app-single-listview',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css'
})
export class Singleview implements OnInit {

  product: any;
  isLoading = true;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private productService: Product,
    private router: Router
  ) {}

  ngOnInit(): void {
    // If navigation passed the product via router state, use it immediately
    const stateProduct = history.state && history.state.product;
    if (stateProduct) {
      this.product = stateProduct;
      this.isLoading = false;
      return;
    }

    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || id === 0) {
      this.error = 'Invalid product ID';
      this.isLoading = false;
      return;
    }

    this.productService.getProductById(id).subscribe(
      (res) => {
        this.product = res;
        this.isLoading = false;
      },
      (error) => {
        this.error = 'Failed to load product details. Please try again.';
        this.isLoading = false;
        console.error('Error loading product:', error);
      }
    );
  }
}
