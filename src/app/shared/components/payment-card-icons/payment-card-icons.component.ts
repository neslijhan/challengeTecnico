import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import {
  PAYMENT_CARD_CATALOG,
  PaymentCardCode,
  PaymentCardDefinition,
} from '../../models/payment-card.model';

@Component({
  selector: 'app-payment-card-icons',
  templateUrl: './payment-card-icons.component.html',
  styleUrl: './payment-card-icons.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentCardIconsComponent {
  readonly cards = input.required<PaymentCardCode[]>();

  protected readonly resolvedCards = computed<PaymentCardDefinition[]>(() =>
    this.cards()
      .map(cardCode => PAYMENT_CARD_CATALOG[cardCode])
      .filter((card): card is PaymentCardDefinition => !!card),
  );
}
