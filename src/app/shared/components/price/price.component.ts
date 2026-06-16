import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import {
  ProductPrice,
  ProductPriceBadge,
  ProductPriceEntry,
  getPrimaryPriceEntry,
} from '../../models/product.model';
import { PaymentCardIconsComponent } from '../payment-card-icons/payment-card-icons.component';
import { PriceBadgeComponent } from '../price-badge/price-badge.component';

@Component({
  selector: 'app-price',
  imports: [CurrencyPipe, PriceBadgeComponent, PaymentCardIconsComponent],
  templateUrl: './price.component.html',
  styleUrl: './price.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceComponent {
  readonly price = input.required<ProductPrice>();
  readonly layout = input<'default' | 'compact'>('default');

  protected readonly activePrice = () => getPrimaryPriceEntry(this.price());
  protected readonly hasPromotion = (entry?: ProductPriceEntry) => !!entry && entry.enabled !== false;
  protected readonly hasCards = (entry?: ProductPriceEntry) => !!entry?.applicableCards?.length;
  protected readonly badge = (entry?: ProductPriceEntry): ProductPriceBadge | undefined =>
    entry?.discountBadge;
}
