import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartCounterComponent } from '../../../features/cart/components/cart-counter/cart-counter.component';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CartCounterComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {}
