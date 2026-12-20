import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

export interface WebhookRequest {
  sessionId: string;
  message: string;
}

export interface WebhookResponse {
  reply: string;
}

@Injectable({
  providedIn: 'root',
})

export class ChatService {
    private http = inject(HttpClient);
    private readonly webhookUrl = environment.webhookUrl;
    private readonly sessionStorageKey = 'tutor_session_id';

    private getOrCreateSessionId(): string {
        let sessionId = localStorage.getItem(this.sessionStorageKey);
        if (!sessionId) {
            sessionId = crypto.randomUUID();
            localStorage.setItem(this.sessionStorageKey, sessionId);
        }
        return sessionId;
    }

    sendMessage(message: string): Observable<WebhookResponse> {
        const payload: WebhookRequest = {
            sessionId: this.getOrCreateSessionId(),
            message,
        };

        return this.http.post<WebhookResponse>(this.webhookUrl, payload);
    }
}
