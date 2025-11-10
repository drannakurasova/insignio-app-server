import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const express = require("express");
const nodemailer = require("nodemailer");


//load env beofre the transporter
const dotenv = require("dotenv");
dotenv.config();
const {EMAIL_ADDRESS, EMAIL_PASSWORD} = process.env;
if (!EMAIL_ADDRESS || !EMAIL_PASSWORD) {
    console.error("Missing email pass or user");
    process.exit(1);
}

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: EMAIL_ADDRESS,
        pass: EMAIL_PASSWORD,
    },
});

export default transporter;