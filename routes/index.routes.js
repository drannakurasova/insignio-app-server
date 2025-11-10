const express = require('express');
const router = require("express").Router();
const Form =require("../models/Form.model");
const Workshop = require("../models/Workshop.model");

/*const transporter = require("../config/transporter.config");*/
let transporter;
(async () => {
  transporter = (await import('../config/transporter.config.js')).default;
})();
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

console.log (typeof transporter);
  console.log (typeof transporter.sendMail);

  try {
    await transporter.sendMail({
      from: `"${name}" <${process.env.EMAIL_ADDRESS}>`,
      to: process.env.EMAIL_ADDRESS,
      replyTo: `${email}`,
      subject: `New message from Insignia Contact, ${name}, ${subject}`,
      text: `${message}`,
    })
    res.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Email send error:", error);
    res.status(500).json({ success: false, message: "Error sending email." });
  }
  })

module.exports = router;