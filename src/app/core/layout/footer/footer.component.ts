import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  protected readonly linkGroups = [
    {
      title: 'Title',
      links: ['Content', 'Content', 'Content', 'Content', 'Content', 'Content'],
    },
    {
      title: 'Title',
      links: ['Content', 'Content', 'Content', 'Content', 'Content', 'Content'],
    },
    {
      title: 'Title',
      links: ['Content', 'Content', 'Content', 'Content', 'Content', 'Content'],
    },
  ];

  protected readonly socialLinks = [
    {
      label: 'Facebook',
      href: 'https://facebook.com',
      iconSrc: '/svg/facebook.svg',
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com',
      iconSrc: '/svg/Instagram.svg',
    },
  ];

  protected readonly storeLinks = [
    {
      label: 'Google Play',
      href: 'https://play.google.com',
      iconSrc: '/svg/googlepay.svg',
    },
    {
      label: 'App Store',
      href: 'https://www.apple.com/app-store/',
      iconSrc: '/svg/appstore.svg',
    },
  ];
}
