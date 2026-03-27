import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router'; 
import { HomeComponent } from './components/home.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomeComponent],
  template: ` 
    <app-home></app-home>
  `, 
})
export class App {
  protected readonly title = signal('my-app');
}
