import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BadgeComponent } from '@demo/ui-common';

export type NavigationItem = {
  id: string;
  label: string;
  icon: string;
  badge?: number;
  active?: boolean;
};

@Component({
  selector: 'cc-navigation',
  template: `
    <nav class="bottom-navigation">
      <div class="nav-items">
        @for (item of items(); track item.id) {
          <button 
            class="nav-item"
            [class.active]="item.active"
            (click)="onItemClick.emit(item)">
            <div class="nav-icon">
              {{ item.icon }}
              @if (item.badge && item.badge > 0) {
                <cc-badge variant="error" class="nav-badge">
                  {{ item.badge }}
                </cc-badge>
              }
            </div>
            <span class="nav-label">{{ item.label }}</span>
          </button>
        }
      </div>
    </nav>
  `,
  styles: [`
    .bottom-navigation {
      background: white;
      border-top: 1px solid #e5e7eb;
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 50;
      padding-bottom: env(safe-area-inset-bottom);
    }

    .nav-items {
      display: flex;
      max-width: 1200px;
      margin: 0 auto;
    }

    .nav-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.25rem;
      padding: 0.75rem 0.5rem;
      background: none;
      border: none;
      cursor: pointer;
      transition: all 0.15s ease;
      color: #6b7280;
    }

    .nav-item.active {
      color: #3b82f6;
      background-color: #eff6ff;
    }

    .nav-item:hover {
      background-color: #f3f4f6;
    }

    .nav-item.active:hover {
      background-color: #dbeafe;
    }

    .nav-icon {
      position: relative;
      font-size: 1.5rem;
      line-height: 1;
    }

    .nav-badge {
      position: absolute;
      top: -8px;
      right: -8px;
      transform: scale(0.8);
      min-width: 16px;
      height: 16px;
      font-size: 10px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .nav-label {
      font-size: 0.75rem;
      font-weight: 500;
      line-height: 1;
    }

    @media (min-width: 768px) {
      .bottom-navigation {
        position: static;
        border-top: none;
        border-bottom: 1px solid #e5e7eb;
        background: #f8fafc;
      }
      
      .nav-items {
        justify-content: center;
        gap: 2rem;
        padding: 0 2rem;
      }
      
      .nav-item {
        flex: none;
        min-width: 100px;
        border-radius: 0.5rem;
        margin: 0.5rem 0;
      }
    }

    @media (max-width: 767px) {
      .nav-item {
        padding: 0.5rem 0.25rem;
      }
      
      .nav-icon {
        font-size: 1.25rem;
      }
      
      .nav-label {
        font-size: 0.625rem;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, BadgeComponent]
})
export class NavigationComponent {
  items = input.required<NavigationItem[]>();
  
  onItemClick = output<NavigationItem>();
}