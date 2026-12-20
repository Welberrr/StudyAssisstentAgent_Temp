import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { marked } from 'marked';
import { ChatService } from '../../http.services/chat.service';
import { ChatMessage } from '../../models/chat-message.model';

@Component({
  imports: [FormsModule],
  selector: 'app-chat',
  styleUrl: './chat.component.scss',
  templateUrl: './chat.component.html',
})
export class Chat {
  private chatService = inject(ChatService);
  private sanitizer = inject(DomSanitizer);

  messages = signal<ChatMessage[]>([]);
  isLoading = signal(false);
  userInput = signal('');

  renderMarkdown(content: string): SafeHtml {
    const html = marked.parse(content, { async: false }) as string;
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
