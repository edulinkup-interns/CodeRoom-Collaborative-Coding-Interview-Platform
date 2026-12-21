import express, { type Express, type Request, type Response } from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app: Express = express()

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
)
app.use(express.json({ limit: "5kb" }))
app.use(express.urlencoded({ limit: "5kb", extended: true }))
app.use(cookieParser())

app.get("/", (_req: Request, res: Response) => {
  res.send("CodeRoom API is running")
})

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" })
})

export default app
