import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from './product.service';

@Component({
  selector: 'app-detail',
  templateUrl: 'detail.page.html',
  styleUrls: ['detail.page.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class DetailPage implements OnInit {
  product: Product | null = null;

  constructor(private route: ActivatedRoute, private productService: ProductService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('Detail page ID:', id);
    if (id) {
      this.productService.getProductById(+id).subscribe((product) => {
        console.log('Fetched product:', product);
        this.product = product;
      });
    }
  }
} 