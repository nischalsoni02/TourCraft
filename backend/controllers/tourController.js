import { Tour } from '../models/Tour.js';

export const getTours = async (req, res) => {
  try {
    const tours = await Tour.findByUserId(req.user.id);
    res.json({ tours });
  } catch (error) {
    console.error('Get tours error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    
    if (!tour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    if (tour.userId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ tour });
  } catch (error) {
    console.error('Get tour error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createTour = async (req, res) => {
  try {
    const { title, description, steps } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const tour = await Tour.create({
      title,
      description: description || '',
      steps: steps || [],
      userId: req.user.id
    });

    res.status(201).json({ 
      message: 'Tour created successfully', 
      tour 
    });
  } catch (error) {
    console.error('Create tour error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateTour = async (req, res) => {
  try {
    const { title, description, steps } = req.body;
    
    const existingTour = await Tour.findById(req.params.id);
    
    if (!existingTour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    if (existingTour.userId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updatedTour = await Tour.update(req.params.id, {
      title,
      description,
      steps
    });

    res.json({ 
      message: 'Tour updated successfully', 
      tour: updatedTour 
    });
  } catch (error) {
    console.error('Update tour error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    
    if (!tour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    if (tour.userId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Tour.delete(req.params.id);
    
    res.json({ message: 'Tour deleted successfully' });
  } catch (error) {
    console.error('Delete tour error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};