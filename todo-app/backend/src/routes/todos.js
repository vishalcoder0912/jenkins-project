const { Router } = require('express')
const mongoose = require('mongoose')
const Todo = require('../models/Todo')

const router = Router()

router.get('/', async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 })
  res.json(todos)
})

router.post('/', async (req, res) => {
  try {
    const todo = await Todo.create({
      title: req.body.title,
      description: req.body.description ?? ''
    })
    res.status(201).json(todo)
  } catch (err) {
    res.status(400).json({ detail: err.message })
  }
})

router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ detail: 'Todo not found' })
  }
  const todo = await Todo.findById(req.params.id)
  if (!todo) return res.status(404).json({ detail: 'Todo not found' })
  res.json(todo)
})

router.put('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ detail: 'Todo not found' })
  }
  const patch = {}
  for (const field of ['title', 'description', 'completed']) {
    if (req.body[field] !== undefined) patch[field] = req.body[field]
  }
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, patch, {
      new: true,
      runValidators: true
    })
    if (!todo) return res.status(404).json({ detail: 'Todo not found' })
    res.json(todo)
  } catch (err) {
    res.status(400).json({ detail: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ detail: 'Todo not found' })
  }
  const todo = await Todo.findByIdAndDelete(req.params.id)
  if (!todo) return res.status(404).json({ detail: 'Todo not found' })
  res.status(204).end()
})

module.exports = router
