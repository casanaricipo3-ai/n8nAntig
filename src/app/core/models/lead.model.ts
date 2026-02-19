export interface Lead {
    full_name: string;
    email: string;
    telegramUsername?: string;
    company: string;
    teamSize: '1-10' | '10-50' | '50-200' | '200+';
    problem: string;
    contactNow: boolean;
}

export interface LeadResponse {
    success: boolean;
    message?: string;
}
