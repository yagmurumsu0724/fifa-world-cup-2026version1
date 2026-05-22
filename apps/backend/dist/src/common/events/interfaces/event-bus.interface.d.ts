export interface IEvent {
    eventName: string;
    aggregateId: string;
    payload: any;
    occurredOn: Date;
}
export interface IEventBus {
    publish(event: IEvent): Promise<void>;
    subscribe(eventName: string, handler: (event: IEvent) => void): void;
    replay(aggregateId: string, fromSequence?: number): Promise<IEvent[]>;
}
