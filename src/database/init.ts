import { db } from "./index";

export async function initDatabase() {
    // 初始化配置数据库
    const config = db.table("config");

    if (await config.get("defaultSearchEngine") === undefined) {
        await config.add("bing", "defaultSearchEngine");
    }
}