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

  sendMessage() {
  const text = this.userInput().trim();

  if (!text || this.isLoading()) {
    return;
  }

  this.messages.update((list) => [
    ...list,
    { role: 'user', content: text, timestamp: new Date() },
  ]);

  this.userInput.set('');
  this.isLoading.set(true);

  this.chatService.sendMessage(text).subscribe({
    next: (res) => {
      this.messages.update((list) => [
        ...list,
        { role: 'assistant', content: res.reply, timestamp: new Date() },
      ]);
      this.isLoading.set(false);
    },
    error: () => {
      this.messages.update((list) => [
        ...list,
        {
          role: 'assistant',
          content: 'Erro ao conectar com o Tutor. Verifique se o n8n está ativo.',
          timestamp: new Date(),
        },
      ]);
      this.isLoading.set(false);
    },
  });
}
}
