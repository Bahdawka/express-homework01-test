import express from 'express'

const PORT = 3000
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
  res.status(200).send('Get root route')
})

app.get('/users', (req, res) => {
  res.status(200).send('Get users route')
})

app.post('/users', (req, res) => {
  if (!req.body.name || req.body.name.trim() === '') {
    return res.status(400).send('Bad Request')
  }

  res.status(201).send('Post users route')
})

app.get('/users/:userId', (req, res) => {
  if (req.params.userId === 'non-existent-id') {
    return res.status(404).send('Not Found')
  }

  res.status(200).send(`Get user by Id route: ${req.params.userId}`)
})

app.put('/users/:userId', (req, res) => {
  if (req.params.userId === 'non-existent-id') {
    return res.status(404).send('Not Found')
  }

  // Валідація даних
  if (!req.body.name || req.body.name.trim() === '') {
    return res.status(400).send('Bad Request')
  }

  res.status(200).send(`Put user by Id route: ${req.params.userId}`)
})

app.delete('/users/:userId', (req, res) => {
  if (req.params.userId === 'non-existent-id') {
    return res.status(404).send('Not Found')
  }

  res.status(204).send()
})

app.get('/articles', (req, res) => {
  res.status(200).send('Get articles route')
})

app.post('/articles', (req, res) => {
  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).send('Bad Request')
  }

  res.status(201).send('Post articles route')
})

app.get('/articles/:articleId', (req, res) => {
  if (req.params.articleId === 'non-existent-id') {
    return res.status(404).send('Not Found')
  }

  res.status(200).send(`Get article by Id route: ${req.params.articleId}`)
})

app.put('/articles/:articleId', (req, res) => {
  if (req.params.articleId === 'non-existent-id') {
    return res.status(404).send('Not Found')
  }

  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).send('Bad Request')
  }

  res.status(200).send(`Put article by Id route: ${req.params.articleId}`)
})

app.delete('/articles/:articleId', (req, res) => {
  if (req.params.articleId === 'non-existent-id') {
    return res.status(404).send('Not Found')
  }

  res.status(204).send()
})

app.use((req, res) => {
  res.status(404).send('Not Found')
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Internal Server Error')
})

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

export { server, app }