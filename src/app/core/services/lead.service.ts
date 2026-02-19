import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Lead, LeadResponse } from '../models/lead.model';
import { catchError, finalize, map, Observable, of, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class LeadService {
    private http = inject(HttpClient);
    private webhookUrl = environment.webhookUrl;

    // Signals for state management
    isLoading = signal(false);
    error = signal<string | null>(null);
    success = signal(false);

    submitLead(lead: Lead): Observable<boolean> {
        this.isLoading.set(true);
        this.error.set(null);
        this.success.set(false);

        // Transform payload if needed, currently sending as is but with contact_now snake_case
        const payload = {
            ...lead,
            telegram_username: lead.telegramUsername || '',
            contact_now: lead.contactNow
        };

        return this.http.post<LeadResponse>(this.webhookUrl, payload).pipe(
            map(() => true), // Assuming 200 OK means success
            tap(() => {
                this.success.set(true);
            }),
            catchError((err: any) => {
                console.error('Lead submission failed', err);
                this.error.set('Something went wrong. Please try again or contact us directly.');
                return of(false);
            }),
            finalize(() => {
                this.isLoading.set(false);
            })
        );
    }

    reset() {
        this.isLoading.set(false);
        this.error.set(null);
        this.success.set(false);
    }
}
