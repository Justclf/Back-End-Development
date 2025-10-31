const express = require('express');
const router = express.Router();
const controller = require('../controllers/questsController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// need to verify token before showing all quest
router.get("/", jwtMiddleware.verifyToken, controller.GetAllQuest);

// create quest
router.post("/", jwtMiddleware.verifyToken, controller.CreateQuest);

// accept quest
router.post("/:questId/accept", jwtMiddleware.verifyToken, controller.AcceptQuest);


module.exports = router;