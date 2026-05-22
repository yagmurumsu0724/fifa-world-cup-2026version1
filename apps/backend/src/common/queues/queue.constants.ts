export const QueueConstants = {
  REALTIME_QUEUE: 'realtime_queue',
  NOTIFICATION_QUEUE: 'notification_queue',
  ANALYTICS_QUEUE: 'analytics_queue',
};

export const getQueueOptions = (queueName: string) => ({
  name: queueName,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
    removeOnComplete: true,
    removeOnFail: false, // Acts as DLQ in BullMQ Dashboard
  },
});
