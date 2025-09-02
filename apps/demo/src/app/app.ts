import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ShellComponent } from '@demo/feature-shell';

@Component({
  imports: [ShellComponent, RouterModule],
  selector: 'app-root',
  template: '<cc-shell></cc-shell>',
  styles: [':host { display: block; width: 100%; height: 100vh; }']
})
export class App {
  protected title = 'ConferenceConnect';
}
