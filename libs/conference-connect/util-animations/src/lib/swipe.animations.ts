import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';

export const swipeAnimations = [
  trigger('swipeCard', [
    state('idle', style({
      transform: 'translateX(0) rotate(0deg)',
      opacity: 1
    })),
    state('swipeRight', style({
      transform: 'translateX(100vw) rotate(30deg)',
      opacity: 0
    })),
    state('swipeLeft', style({
      transform: 'translateX(-100vw) rotate(-30deg)',
      opacity: 0
    })),
    transition('idle => swipeRight', [
      animate('300ms ease-out')
    ]),
    transition('idle => swipeLeft', [
      animate('300ms ease-out')
    ]),
    transition('* => idle', [
      animate('200ms ease-in')
    ])
  ]),

  trigger('cardStack', [
    state('front', style({
      zIndex: 3,
      transform: 'scale(1) translateY(0)',
      opacity: 1
    })),
    state('middle', style({
      zIndex: 2,
      transform: 'scale(0.95) translateY(8px)',
      opacity: 0.8
    })),
    state('back', style({
      zIndex: 1,
      transform: 'scale(0.9) translateY(16px)',
      opacity: 0.6
    })),
    transition('* => *', [
      animate('300ms ease-out')
    ])
  ]),

  trigger('swipeAction', [
    transition(':enter', [
      style({ scale: 0, opacity: 0 }),
      animate('200ms ease-out', style({ scale: 1, opacity: 1 }))
    ]),
    transition(':leave', [
      animate('150ms ease-in', style({ scale: 0, opacity: 0 }))
    ])
  ]),

  trigger('bounce', [
    transition(':enter', [
      animate('600ms ease-out', keyframes([
        style({ transform: 'scale(0)', offset: 0 }),
        style({ transform: 'scale(1.2)', offset: 0.5 }),
        style({ transform: 'scale(0.9)', offset: 0.8 }),
        style({ transform: 'scale(1)', offset: 1 })
      ]))
    ])
  ])
];

export const fadeInOut = trigger('fadeInOut', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate('200ms ease-in', style({ opacity: 1 }))
  ]),
  transition(':leave', [
    animate('200ms ease-out', style({ opacity: 0 }))
  ])
]);

export const scaleInOut = trigger('scaleInOut', [
  transition(':enter', [
    style({ transform: 'scale(0)', opacity: 0 }),
    animate('250ms cubic-bezier(0.34, 1.56, 0.64, 1)', 
      style({ transform: 'scale(1)', opacity: 1 }))
  ]),
  transition(':leave', [
    animate('200ms ease-in', 
      style({ transform: 'scale(0)', opacity: 0 }))
  ])
]);

export const slideUp = trigger('slideUp', [
  transition(':enter', [
    style({ transform: 'translateY(100%)' }),
    animate('300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)', 
      style({ transform: 'translateY(0)' }))
  ]),
  transition(':leave', [
    animate('200ms ease-in', 
      style({ transform: 'translateY(100%)' }))
  ])
]);