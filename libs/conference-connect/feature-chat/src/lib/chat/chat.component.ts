import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatListComponent } from '../chat-list/chat-list.component';

@Component({
  selector: 'cc-chat',
  template: `
    <div class="chat-feature">
      <cc-chat-list />
    </div>
  `,
  styles: [`
    .chat-feature {
      width: 100%;
      min-height: 100vh;
      background: #f8fafc;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChatListComponent]
})
export class ChatComponent {}