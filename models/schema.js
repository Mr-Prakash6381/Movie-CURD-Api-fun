import { model, Schema } from "mongoose";

// Write the schema

const schema = new Schema({
  title: String,
  description: String,
});

// Create your model
const Movie = model("Movie", schema);

//  export default Movi  module.exports = router;

export default Movie;
