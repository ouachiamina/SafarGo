import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth'
import voyagesRouter from './routes/voyages'
import reservationsRouter from './routes/reservations'
import paiementsRouter from './routes/paiements'

const app = express()
const PORT = 8080

app.use(cors())
app.use(express.json())

app.use('/api', authRouter)
app.use('/api', voyagesRouter)
app.use('/api', reservationsRouter)
app.use('/api', paiementsRouter)

app.listen(PORT, () => {
  console.log(`SafarGo API pret sur http://localhost:${PORT}`)
})
