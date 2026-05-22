export declare const QueueConstants: {
    REALTIME_QUEUE: string;
    NOTIFICATION_QUEUE: string;
    ANALYTICS_QUEUE: string;
};
export declare const getQueueOptions: (queueName: string) => {
    name: string;
    defaultJobOptions: {
        attempts: number;
        backoff: {
            type: string;
            delay: number;
        };
        removeOnComplete: boolean;
        removeOnFail: boolean;
    };
};
