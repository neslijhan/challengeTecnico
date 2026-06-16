import { CurrencyPipe, DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PaymentCardIconsComponent } from '../../../../shared/components/payment-card-icons/payment-card-icons.component';
import { CartStore } from '../../cart.store';

@Component({
  selector: 'app-cart-drawer',
  imports: [CurrencyPipe, RouterLink, PaymentCardIconsComponent],
  templateUrl: './cart-drawer.component.html',
  styleUrl: './cart-drawer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartDrawerComponent {
  private readonly document = inject(DOCUMENT);

  protected readonly cartStore = inject(CartStore);

  constructor() {
    effect(() => {
      this.document.body.style.overflow = this.cartStore.isOpen() ? 'hidden' : '';
    });
  }
}
