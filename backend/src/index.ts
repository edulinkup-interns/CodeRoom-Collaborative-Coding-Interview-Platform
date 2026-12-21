import "dotenv/config" // must load before anything reads process.env
import app from "./app.ts"

const port = Number(process.env.PORT) || 3000

app.listen(port, () => {
  console.log(`Server listening on port ${port}`)
})
