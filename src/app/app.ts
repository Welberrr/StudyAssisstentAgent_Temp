import { Component, signal } from '@angular/core';
import { Chat } from './components/chat/chat.component';

@Component({
  selector: 'app-root',
  imports: [Chat],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}
