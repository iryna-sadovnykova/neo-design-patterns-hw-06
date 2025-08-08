import { IMessageService } from "./IMessageService";

export class RateLimitProxy implements IMessageService {
    private lastCall = 0;

    constructor(
        private readonly wrappee: IMessageService,
        private readonly intervalMs: number
    ) { }

    send(message: string): void {
        const now = Date.now();
        if (now - this.lastCall >= this.intervalMs) {
            this.wrappee.send(message);
            this.lastCall = now;
        } else {
            console.log("[RateLimit] skipped");
        }
    }
}

export function createRateLimitProxy(
    wrappee: IMessageService,
    intervalMs: number
): IMessageService {
    return new RateLimitProxy(wrappee, intervalMs);
}
