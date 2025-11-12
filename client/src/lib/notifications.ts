export class NotificationService {
  private intervalId: NodeJS.Timeout | null = null;

  async requestPermission(): Promise<boolean> {
    if (!("Notification" in window)) {
      console.warn("This browser does not support notifications");
      return false;
    }

    if (Notification.permission === "granted") {
      return true;
    }

    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    }

    return false;
  }

  async showNotification(title: string, body: string, icon?: string): Promise<void> {
    const hasPermission = await this.requestPermission();
    
    if (!hasPermission) {
      return;
    }

    new Notification(title, {
      body,
      icon: icon || "/favicon.png",
      badge: "/favicon.png",
      tag: "ms-wellness",
      requireInteraction: false,
    });

    if ("vibrate" in navigator) {
      navigator.vibrate([200, 100, 200]);
    }
  }

  scheduleWaterReminders(
    intervalMinutes: number,
    startTime: string,
    endTime: string
  ): void {
    this.stopWaterReminders();

    const checkAndNotify = () => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

      if (currentTime >= startTime && currentTime <= endTime) {
        this.showNotification(
          "💧 Time to Hydrate!",
          "Remember to drink a glass of water to stay healthy and energized."
        );
      }
    };

    const intervalMs = intervalMinutes * 60 * 1000;
    this.intervalId = setInterval(checkAndNotify, intervalMs);

    checkAndNotify();
  }

  stopWaterReminders(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export const notificationService = new NotificationService();
