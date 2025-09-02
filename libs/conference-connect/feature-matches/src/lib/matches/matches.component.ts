import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchListComponent } from '../match-list/match-list.component';

@Component({
  selector: 'cc-matches',
  template: `
    <div class="matches-feature">
      <cc-match-list />
    </div>
  `,
  styles: [`
    .matches-feature {
      width: 100%;
      min-height: 100vh;
      background: #f8fafc;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatchListComponent]
})
export class MatchesComponent {}