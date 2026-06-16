import { Injectable, computed, signal } from '@angular/core';

import { CartItem } from '../../shared/models/cart-item.model';
import { PaymentCardCode } from '../../shared/models/payment-card.model';

@Injectable({
  providedIn: 'root',
})
export class CartStore {
  private readonly itemsState = signal<CartItem[]>([]);
  private readonly isOpenState = signal(false);

  readonly items = this.itemsState.asReadonly();
  readonly isOpen = this.isOpenState.asReadonly();
  readonly totalItems = computed(() =>
    this.itemsState().reduce((total, item) => total + item.quantity, 0),
  );
  readonly subtotal = computed(() =>
    this.itemsState().reduce((total, item) => total + item.quantity * item.unitPrice, 0),
  );
  readonly regularSubtotal = computed(() =>
    this.itemsState().reduce((total, item) => total + item.quantity * item.regularUnitPrice, 0),
  );
  readonly summaryCards = computed<PaymentCardCode[]>(() =>
    Array.from(
      new Set(
        this.itemsState().flatMap(item => item.applicableCards ?? []),
      ),
    ),
  );
  readonly allItemsUseCardBenefits = computed(() =>
    this.itemsState().length > 0 &&
    this.itemsState().every(item => (item.applicableCards?.length ?? 0) > 0),
  );
  readonly hasAnyCardBenefit = computed(() =>
    this.itemsState().some(item => (item.applicableCards?.length ?? 0) > 0),
  );
  readonly summaryLabel = computed(() => {
    if (this.allItemsUseCardBenefits()) {
      return 'Exclusivo con tarjeta';
    }

    if (this.hasAnyCardBenefit()) {
      return 'Total con beneficios';
    }

    return 'Total final';
  });

  addItem(item: CartItem): void {
    const existing = this.itemsState().find(
      current => current.productId === item.productId && current.variantId === item.variantId,
    );

    if (!existing) {
      this.itemsState.set([...this.itemsState(), item]);
      return;
    }

    this.itemsState.set(
      this.itemsState().map(current =>
        current.productId === item.productId && current.variantId === item.variantId
          ? { ...current, quantity: current.quantity + item.quantity }
          : current,
      ),
    );
  }

  removeItem(productId: string, variantId: string): void {
    this.itemsState.set(
      this.itemsState().filter(
        item => item.productId !== productId || item.variantId !== variantId,
      ),
    );
  }

  open(): void {
    this.isOpenState.set(true);
  }

  close(): void {
    this.isOpenState.set(false);
  }

  toggle(): void {
    this.isOpenState.update(isOpen => !isOpen);
  }
}
