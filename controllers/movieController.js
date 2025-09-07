import Movie from "../models/schema.js";

export const MovieIndex = (req, res) => {
  res.send("Get all movies-------");
};

export const MovieCreate = async (req, res) => {
  try {
    const newMovie = new Movie({
      title: req.body.title,
      description: req.body.description,
    });
    const movie = await newMovie.save();
    res.status(200).json(movie);
  } catch (error) {
    res.status(401).send({ Message: "The Data add Not Successfully" });
  }
};

export const MovieUpdate = (req, res) => {
  res.send("Update movie with ID: ");
};

export const MovieDelete = (req, res) => {
  res.send("Delete movie with ID:");
};
