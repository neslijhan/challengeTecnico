import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { CartStore } from '../../cart.store';

@Component({
  selector: 'app-cart-counter',
  templateUrl: './cart-counter.component.html',
  styleUrl: './cart-counter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartCounterComponent {
  protected readonly cartStore = inject(CartStore);
}
