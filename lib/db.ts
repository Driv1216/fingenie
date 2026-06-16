import mysql from "mysql2/promise"
import fs from "fs"
import path from "path"

let pool: mysql.Pool | null = null

export async function initializePool(): Promise<mysql.Pool> {
  if (pool) {
    return pool
  }

  const caPath = process.env.AIVEN_CA_PATH
  if (!caPath) {
    throw new Error("AIVEN_CA_PATH environment variable is not set")
  }

  const caCertPath = path.resolve(caPath)
  if (!fs.existsSync(caCertPath)) {
    throw new Error(`CA certificate not found at ${caCertPath}`)
  }

  const caCert = fs.readFileSync(caCertPath, "utf-8")

  pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number.parseInt(process.env.DB_PORT || "3306", 10),
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: {
      ca: caCert,
      rejectUnauthorized: true,
    },
  })

  return pool
}

export async function getConnection(): Promise<mysql.PoolConnection> {
  const connectionPool = await initializePool()
  return connectionPool.getConnection()
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end()
    pool = null
  }
}
