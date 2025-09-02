import { trigger, state, style, transition, animate, keyframes, group } from '@angular/animations';

export const matchAnimations = [
  trigger('matchFound', [
    transition(':enter', [
      group([
        animate('500ms ease-out', keyframes([
          style({ transform: 'scale(0) rotate(0deg)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.2) rotate(5deg)', opacity: 0.8, offset: 0.6 }),
          style({ transform: 'scale(0.95) rotate(-2deg)', opacity: 0.9, offset: 0.8 }),
          style({ transform: 'scale(1) rotate(0deg)', opacity: 1, offset: 1 })
        ])),
        animate('500ms ease-out', keyframes([
          style({ filter: 'blur(0px)', offset: 0 }),
          style({ filter: 'blur(2px)', offset: 0.3 }),
          style({ filter: 'blur(0px)', offset: 1 })
        ]))
      ])
    ])
  ]),

  trigger('heartBeat', [
    transition('* => beat', [
      animate('400ms ease-out', keyframes([
        style({ transform: 'scale(1)', offset: 0 }),
        style({ transform: 'scale(1.3)', offset: 0.2 }),
        style({ transform: 'scale(1)', offset: 0.4 }),
        style({ transform: 'scale(1.2)', offset: 0.6 }),
        style({ transform: 'scale(1)', offset: 1 })
      ]))
    ])
  ]),

  trigger('sparkle', [
    transition(':enter', [
      animate('800ms ease-out', keyframes([
        style({ 
          transform: 'scale(0) rotate(0deg)', 
          opacity: 0,
          filter: 'brightness(1)',
          offset: 0 
        }),
        style({ 
          transform: 'scale(1.5) rotate(180deg)', 
          opacity: 1,
          filter: 'brightness(1.5)',
          offset: 0.5 
        }),
        style({ 
          transform: 'scale(1) rotate(360deg)', 
          opacity: 0.8,
          filter: 'brightness(1)',
          offset: 1 
        })
      ]))
    ]),
    transition(':leave', [
      animate('300ms ease-in', style({ 
        transform: 'scale(0)', 
        opacity: 0 
      }))
    ])
  ]),

  trigger('pulse', [
    state('idle', style({ transform: 'scale(1)' })),
    state('active', style({ transform: 'scale(1.05)' })),
    transition('idle <=> active', animate('150ms ease-in-out'))
  ])
];

export const celebrationAnimation = trigger('celebration', [
  transition(':enter', [
    animate('1000ms ease-out', keyframes([
      style({ 
        transform: 'scale(0) rotate(0deg)',
        opacity: 0,
        filter: 'hue-rotate(0deg)',
        offset: 0 
      }),
      style({ 
        transform: 'scale(1.2) rotate(180deg)',
        opacity: 1,
        filter: 'hue-rotate(90deg)',
        offset: 0.3 
      }),
      style({ 
        transform: 'scale(0.9) rotate(270deg)',
        opacity: 1,
        filter: 'hue-rotate(180deg)',
        offset: 0.6 
      }),
      style({ 
        transform: 'scale(1) rotate(360deg)',
        opacity: 1,
        filter: 'hue-rotate(360deg)',
        offset: 1 
      })
    ]))
  ])
]);