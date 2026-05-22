"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getQueueOptions = exports.QueueConstants = void 0;
exports.QueueConstants = {
    REALTIME_QUEUE: 'realtime_queue',
    NOTIFICATION_QUEUE: 'notification_queue',
    ANALYTICS_QUEUE: 'analytics_queue',
};
const getQueueOptions = (queueName) => ({
    name: queueName,
    defaultJobOptions: {
        attempts: 3,
        backoff: {
            type: 'exponential',
            delay: 1000,
        },
        removeOnComplete: true,
        removeOnFail: false,
    },
});
exports.getQueueOptions = getQueueOptions;
//# sourceMappingURL=queue.constants.js.map