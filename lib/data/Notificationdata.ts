import { NotificationType } from "@/app/generated/prisma/client"
export type NotificationProps = {
    message:string,
    date:string,
    type:NotificationType
}
export const scheduledEvents:NotificationProps[] = [
    { date: "08-12", message: "ペルセウス座流星群が、極大です", type: "RYUSEIGUNN" },
    { date: "12-14", message: "ふたご座流星群が、極大です", type: "RYUSEIGUNN" },
]