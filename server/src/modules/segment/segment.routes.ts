import { Router } from 'express';
import { Segment } from './segment.model.js';
import { Customer } from '../customer/customer.model.js';

const router = Router();

// GET /api/segments - List all segments
router.get('/', async (req, res) => {
  try {
    const segments = await Segment.find().sort({ createdAt: -1 });
    res.json(segments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch segments' });
  }
});

// GET /api/segments/:id - Get single segment
router.get('/:id', async (req, res) => {
  try {
    const segment = await Segment.findById(req.params.id);

    if (!segment) {
      return res.status(404).json({ error: 'Segment not found' });
    }

    res.json(segment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch segment' });
  }
});

// GET /api/segments/:id/customers - Get customers in segment
router.get('/:id/customers', async (req, res) => {
  try {
    const customers = await Customer.find({ segments: req.params.id })
      .populate('segments')
      .populate('tags');

    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch segment customers' });
  }
});

// POST /api/segments - Create segment
router.post('/', async (req, res) => {
  try {
    const segment = new Segment(req.body);
    await segment.save();
    res.status(201).json(segment);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create segment' });
  }
});

// PUT /api/segments/:id - Update segment
router.put('/:id', async (req, res) => {
  try {
    const segment = await Segment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!segment) {
      return res.status(404).json({ error: 'Segment not found' });
    }

    res.json(segment);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update segment' });
  }
});

// DELETE /api/segments/:id - Delete segment
router.delete('/:id', async (req, res) => {
  try {
    const segment = await Segment.findByIdAndDelete(req.params.id);

    if (!segment) {
      return res.status(404).json({ error: 'Segment not found' });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete segment' });
  }
});

export default router;