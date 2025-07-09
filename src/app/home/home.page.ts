import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductService, Product } from '../product.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, CommonModule, RouterModule],
})
export class HomePage implements OnInit, AfterViewInit {
  products: Product[] = [];
  showDropdown = false;
  @ViewChild('carousel', { static: false }) carouselRef!: ElementRef<HTMLDivElement>;

  private isDown = false;
  private startX = 0;
  private scrollLeft = 0;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((res) => {
      this.products = res.products;
      console.log('Fetched products:', this.products);
    });
  }

  ngAfterViewInit() {
    const carousel = this.carouselRef.nativeElement;
    carousel.addEventListener('mousedown', this.onMouseDown);
    carousel.addEventListener('mouseleave', this.onMouseLeave);
    carousel.addEventListener('mouseup', this.onMouseUp);
    carousel.addEventListener('mousemove', this.onMouseMove);
  }

  onMouseDown = (e: MouseEvent) => {
    this.isDown = true;
    this.startX = e.pageX - this.carouselRef.nativeElement.offsetLeft;
    this.scrollLeft = this.carouselRef.nativeElement.scrollLeft;
    this.carouselRef.nativeElement.classList.add('cursor-grabbing');
  };

  onMouseLeave = () => {
    this.isDown = false;
    this.carouselRef.nativeElement.classList.remove('cursor-grabbing');
  };

  onMouseUp = () => {
    this.isDown = false;
    this.carouselRef.nativeElement.classList.remove('cursor-grabbing');
  };

  onMouseMove = (e: MouseEvent) => {
    if (!this.isDown) return;
    e.preventDefault();
    const x = e.pageX - this.carouselRef.nativeElement.offsetLeft;
    const walk = (x - this.startX) * 1.5; // scroll-fast
    this.carouselRef.nativeElement.scrollLeft = this.scrollLeft - walk;
  };

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  goToDetail(id: number) {
    debugger;
    console.log('Navigating to detail for product id:', id);
    this.router.navigate(['/detail', id]);
  }
}
