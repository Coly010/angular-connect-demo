import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cc-container',
  template: `
    <div [class]="containerClasses()">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .container-sm {
      max-width: 640px;
    }

    .container-md {
      max-width: 768px;
    }

    .container-lg {
      max-width: 1024px;
    }

    .container-xl {
      max-width: 1280px;
    }

    .container-fluid {
      max-width: none;
    }

    .container-centered {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }

    .container-padded {
      padding: 2rem 1rem;
    }

    .container-padded-lg {
      padding: 4rem 1rem;
    }

    @media (min-width: 640px) {
      .container {
        padding: 0 2rem;
      }
      
      .container-padded {
        padding: 2rem;
      }
      
      .container-padded-lg {
        padding: 4rem 2rem;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class ContainerComponent {
  maxWidth = input<'sm' | 'md' | 'lg' | 'xl' | 'fluid'>('lg');
  centered = input(false);
  padded = input(false);
  paddedLarge = input(false);

  containerClasses() {
    const classes = ['container'];
    
    if (this.maxWidth() !== 'lg') {
      classes.push(`container-${this.maxWidth()}`);
    }
    
    if (this.centered()) {
      classes.push('container-centered');
    }
    
    if (this.paddedLarge()) {
      classes.push('container-padded-lg');
    } else if (this.padded()) {
      classes.push('container-padded');
    }
    
    return classes.join(' ');
  }
}