import sqlite3 from "sqlite3";
import { open } from "sqlite";

export async function initDB() {
    return open({
        filename: "./db/finance.db",
        driver: sqlite3.Database
    });
}
