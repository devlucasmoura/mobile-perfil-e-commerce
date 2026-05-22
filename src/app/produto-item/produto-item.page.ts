import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonButton, IonSpinner, IonBadge
} from '@ionic/angular/standalone';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-produto-item',
  templateUrl: './produto-item.page.html',
  styleUrls: ['./produto-item.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonButton, IonSpinner, IonBadge
  ]
})
export class ProdutoItemPage implements OnInit {
  products: Product[] = [];
  currentIndex = 0;
  loading = true;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getAll().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  get current(): Product | null {
    return this.products[this.currentIndex] ?? null;
  }

  anterior() {
    if (this.currentIndex > 0) this.currentIndex--;
  }

  proximo() {
    if (this.currentIndex < this.products.length - 1) this.currentIndex++;
  }
}
