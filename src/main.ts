import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app';
import { HomeComponent } from './app/pages/home/home';
import { CartComponent } from './app/pages/cart/cart';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', component: HomeComponent }, // default home
      { path: 'cart', component: CartComponent } // cart page
    ])
  ]
});
