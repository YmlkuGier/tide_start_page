import { db } from "@/database"
import {notify} from "@/components/notification";

export class ConfigRepository {
    static async updateConfig(key: string, value: any) {
        try {
            await db.table("config").put(value, key);
        } catch (e: unknown) {
            if (e instanceof Error) {
                notify({ type: "error", title: "配置修改失败", message: e.message })
            } else {
                notify({ type: "error", title: "配置修改失败", message: "未知错误" })
                console.error(e)
            }
            return;
        }
        notify({ type: "success", title: "配置修改成功", message: "" })
    }

    static async getConfig(key: string) {
        try {
            return await db.table("config").get(key);
        } catch (e: unknown) {
            if (e instanceof Error) {
                notify({ type: "error", title: "配置获取失败", message: e.message })
            } else {
                notify({ type: "error", title: "配置获取失败", message: "未知错误" })
                console.error(e)
            }
            return;
        }
    }
}