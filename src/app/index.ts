import expres from "express";
import type { Express } from "express";

export function createApplication(): Express {
  const app = expres()

// middlewares




// routes
app.get('/', (req,res) => {
  return res.json({message: "Welcome to Uday Auth Service" })
})



  return app
}
