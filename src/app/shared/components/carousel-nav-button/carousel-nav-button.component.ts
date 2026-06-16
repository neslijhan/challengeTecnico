import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-carousel-nav-button',
  templateUrl: './carousel-nav-button.component.html',
  styleUrl: './carousel-nav-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarouselNavButtonComponent {
  readonly direction = input<'previous' | 'next'>('next');
  readonly disabled = input(false);
  readonly ariaLabel = input('Navegar carrusel');

  protected readonly iconSrc = computed(() =>
    this.disabled() ? '/svg/inactiveArrow.svg' : '/svg/activeArrow.svg',
  );
  protected readonly shouldFlip = computed(() => this.direction() === 'previous' !== this.disabled());
}
