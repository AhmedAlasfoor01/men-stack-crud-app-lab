const express = require('express')
const mongoose = require('mongoose')
const methodOverride = require('method-override')
const Car = require('./models/Car')

const app = express()

//so we connect the mongos with our db 
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});


// Setup
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))

/ Routes
// INDEX - Show all cars
app.get('/cars', async (req, res) => {
  const cars = await Car.find({})
  res.render('index', { cars })
})

// NEW - Show form to create car
app.get('/cars/new', (req, res) => {
  res.render('new')
})

// CREATE - Add new car
app.post('/cars', async (req, res) => {
  await Car.create(req.body)
  res.redirect('/cars')
})

// SHOW - Display one car
app.get('/cars/:id', async (req, res) => {
  const car = await Car.findById(req.params.id)
  res.render('show', { car })
})

// EDIT - Show edit form
app.get('/cars/:id/edit', async (req, res) => {
  const car = await Car.findById(req.params.id)
  res.render('edit', { car })
})

// UPDATE - Update car
app.put('/cars/:id', async (req, res) => {
  await Car.findByIdAndUpdate(req.params.id, req.body)
  res.redirect(`/cars/${req.params.id}`)
})

// DELETE - Remove car
app.delete('/cars/:id', async (req, res) => {
  await Car.findByIdAndDelete(req.params.id)
  res.redirect('/cars')
})

// Redirect root to cars
app.get('/', (req, res) => {
  res.redirect('/cars')
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})



