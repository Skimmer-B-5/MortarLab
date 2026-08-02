import type { BatchSchedule } from "./scheduleGenerator";

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: Date;
  severity: "info" | "warning" | "danger";
  completed: boolean;
}

const DAY = 24 * 60 * 60 * 1000;

function daysBetween(a: Date, b: Date) {
  const x = new Date(a);
  const y = new Date(b);

  x.setHours(0, 0, 0, 0);
  y.setHours(0, 0, 0, 0);

  return Math.floor((x.getTime() - y.getTime()) / DAY);
}

export function generateNotifications(
  schedule: BatchSchedule[],
  today = new Date()
): NotificationItem[] {
  const notifications: NotificationItem[] = [];

  schedule.forEach((batch) => {
    const checks = [
      {
        name: "Casting",
        date: batch.castDate,
      },
      {
        name: "Unmould",
        date: batch.unmouldDate,
      },
      {
        name: "7-Day Test",
        date: batch.test7Date,
      },
      {
        name: "28-Day Test",
        date: batch.test28Date,
      },
      {
        name: "90-Day Test",
        date: batch.test90Date,
      },
    ];

    checks.forEach((event) => {
      const diff = daysBetween(event.date, today);

      if (diff === 0) {
        notifications.push({
          id: `${batch.batchNumber}-${event.name}`,
          title: event.name,
          message: `Batch ${batch.batchNumber} is due today.`,
          date: event.date,
          severity: "warning",
          completed: false,
        });
      }

      if (diff === 1) {
        notifications.push({
          id: `${batch.batchNumber}-${event.name}-tomorrow`,
          title: event.name,
          message: `Batch ${batch.batchNumber} is scheduled tomorrow.`,
          date: event.date,
          severity: "info",
          completed: false,
        });
      }

      if (diff < 0) {
        notifications.push({
          id: `${batch.batchNumber}-${event.name}-late`,
          title: `${event.name} Overdue`,
          message: `Batch ${batch.batchNumber} is overdue by ${Math.abs(
            diff
          )} day(s).`,
          date: event.date,
          severity: "danger",
          completed: false,
        });
      }
    });
  });

  const order = {
    danger: 0,
    warning: 1,
    info: 2,
  };

  return notifications.sort((a, b) => {
    if (order[a.severity] !== order[b.severity]) {
      return order[a.severity] - order[b.severity];
    }

    return a.date.getTime() - b.date.getTime();
  });
}