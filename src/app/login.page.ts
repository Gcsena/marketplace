import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
// import { ProductService } from './product.service';

@Component({
  selector: 'app-login',
  templateUrl: 'login.page.html',
  standalone: true,
  imports: [FormsModule, CommonModule],
})
export class LoginPage {
  username = '';
  password = '';
  usernameError = false;
  passwordError = false;
  loginError = '';

  // constructor(private router: Router, private productService: ProductService) {}
  constructor(private router: Router) {}

  onLogin(event: Event) {
    event.preventDefault();
    this.usernameError = !this.username.trim();
    this.passwordError = !this.password.trim();
    this.loginError = '';
    if (!this.usernameError && !this.passwordError) {
      // this.productService.login(this.username, this.password).subscribe({
      //   next: (res) => {
      //     localStorage.setItem('token', res.token);
      //     this.router.navigate(['/home']);
      //   },
      //   error: (err) => {
      //     this.loginError = 'Invalid username or password.';
      //   }
      // });
      this.router.navigate(['/home']);
    }
  }
} 