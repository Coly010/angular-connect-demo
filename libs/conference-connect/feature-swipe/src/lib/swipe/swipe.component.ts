import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SwipeDeckComponent } from '../swipe-deck/swipe-deck.component';

@Component({
  selector: 'cc-swipe',
  template: `
    <div class="swipe-feature">
      <cc-swipe-deck />
    </div>
  `,
  styles: [`
    .swipe-feature {
      width: 100%;
      height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, SwipeDeckComponent]
})
export class SwipeComponent {}