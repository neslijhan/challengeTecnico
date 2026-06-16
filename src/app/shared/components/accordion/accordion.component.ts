import { ChangeDetectionStrategy, Component, effect, input, output, signal } from '@angular/core';

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionComponent {
  readonly items = input.required<AccordionItem[]>();
  readonly openItemIds = input<string[]>([]);
  readonly openItemIdsChange = output<string[]>();

  protected readonly openIds = signal(new Set<string>());

  constructor() {
    effect(() => {
      this.openIds.set(new Set(this.openItemIds()));
    });
  }

  protected isOpen(itemId: string): boolean {
    return this.openIds().has(itemId);
  }

  protected toggle(itemId: string): void {
    const next = new Set(this.openIds());
    next.has(itemId) ? next.delete(itemId) : next.add(itemId);
    this.openIds.set(next);
    this.openItemIdsChange.emit(Array.from(next));
  }
}
