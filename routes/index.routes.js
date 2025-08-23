const router = require("express").Router();
const Form =require("../models/Form.model");
const Workshop = require("../models/Workshop.model");

router.get("/", (req, res, next) => {
  res.json("All good in here");
});

//  GET to show the home page
router.get("/insignia/home", async (req, res, next) => {
  try {
    res.json ("home")
  } catch (error) {
    console.log(error);
  }
})

// GET for the learning Spanish page
router.get ("/insignia/learning-spanish", async (req, res, next)=> {
  try {
    res.json ("learning spanish")
  } catch (error) {
    console.log(error);
  }
})

// GET for the learning English page
router.get ("/insignia/learning-english", async (req, res, next) => {
  try {
    res.json ("learning english")
    console.log("backend learning eng")
  } catch (error) {
    console.log (error)
  }
})

//GET for the workshops page
router.get ("/insignia/workshops", async (req, res, next) => {
  try {
    const allWorkshops = await Workshop.find();
    res.json ({allWorkshops});
  } catch (error) {
    console.log(error);
  }
})

//GET for the contact page
router.get ("/insignia/contact", async (req, res, next) => {
  try {
    const allForms = await Form.find();
    res.json ({allForms});
  } catch (error) {
    console.log(error);
  }
})

//POST to catch changes in the contact form
router.post("/insignia/contact", async (req, res, next) => {
const { name, email, subject, message } = req.body;

  if (!name || !email || !subject) {
    return res
      .status(400)
      .json({ errorMessage: "Please fill in all the fields" });
  }

  try {
    const newForm = await Form.create({
      name,
      email,
      subject,
      message,
    });
    res.json({ newForm });
    console.log("trying new form");
  } catch (error) {
    console.log (error);
  }
})
module.exports = router;