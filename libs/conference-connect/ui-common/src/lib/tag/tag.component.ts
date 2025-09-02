import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cc-tag',
  template: `
    <span [class]="tagClasses()">
      <ng-content></ng-content>
      @if (removable()) {
        <button 
          type="button"
          class="remove-btn"
          (click)="onRemove.emit()"
          aria-label="Remove tag"
        >
          ×
        </button>
      }
    </span>
  `,
  styles: [`
    .tag {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.375rem 0.75rem;
      background-color: #eff6ff;
      color: #1e40af;
      border: 1px solid #bfdbfe;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .tag-skill {
      background-color: #f0f9ff;
      color: #0c4a6e;
      border-color: #7dd3fc;
    }

    .tag-goal {
      background-color: #ecfdf5;
      color: #064e3b;
      border-color: #6ee7b7;
    }

    .tag-company {
      background-color: #fef7ff;
      color: #7c2d12;
      border-color: #f3e8ff;
    }

    .remove-btn {
      background: none;
      border: none;
      color: currentColor;
      font-size: 1.25rem;
      line-height: 1;
      cursor: pointer;
      padding: 0;
      margin-left: 0.25rem;
      opacity: 0.7;
      transition: opacity 0.15s ease;
    }

    .remove-btn:hover {
      opacity: 1;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class TagComponent {
  variant = input<'default' | 'skill' | 'goal' | 'company'>('default');
  removable = input(false);
  
  onRemove = output<void>();

  tagClasses() {
    const variant = this.variant();
    return variant === 'default' ? 'tag' : `tag tag-${variant}`;
  }
}