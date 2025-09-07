const express = require("express");
const { MovieCreate, MovieIndex, MovieUpdate, MovieDelete } = require("../controllers/movieController");
const router = express.Router(); // Use Router(), not express()

// R - For Reading
router.get('/',MovieIndex );

// C - For Creating Movie
router.post('/',MovieCreate );

// U - For Updating Movie
router.put('/:id',MovieUpdate );

// D - For Deleting Movie
router.delete('/:id',MovieDelete);

// Export the router
 module.exports = router; // Use CommonJS export
