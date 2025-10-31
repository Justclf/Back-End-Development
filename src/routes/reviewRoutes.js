const express = require('express');
const router = express.Router();
const controller = require('../controllers/reviewController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// show all review
router.get('/', controller.readAllReview);

// create review
router.post('/', jwtMiddleware.verifyToken, controller.createReview);

// update review
router.put('/:id', jwtMiddleware.verifyToken, controller.updateReviewById);

// delete review
router.delete('/:id', jwtMiddleware.verifyToken, controller.deleteReviewById);

module.exports = router;