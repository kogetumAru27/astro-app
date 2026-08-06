"use server";
import { prisma } from "@/lib/prisma";
import { scheduledEvents } from "../data/Notificationdata";
export async function createTodayNotification() {
  const today = new Date();
  const monthDay = `${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const event = scheduledEvents.find((e) => e.date === monthDay);

  if (!event) {
    return { success: false, message: "今日は、イベントは、ありません" };
  }
  const existing = await prisma.notification.findFirst({
    where:{message:event.message}
  });
  if(!existing){
    return {success:false,message: "既に、作成済みです" }
  }

  await prisma.notification.create({
    data: {
      message: event.message,
      type: event.type,
    },
  });

  return { success: true };
}