const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, validateListing } = require("../middleware.js");

const listingController = require("../controllers/listing.js");

const multer = require('multer')
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage });

//This all Route is Middleware.


router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,

        upload.single('listing[image]'),
        validateListing,
        wrapAsync(listingController.createListing
        ));

//new Route
router.get("/new", isLoggedIn, listingController.renderNewForm);


router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(
        isLoggedIn,
        upload.single('listing[image]'),
        validateListing,
        wrapAsync(listingController.updateListing))
    .delete(
        isLoggedIn,
        wrapAsync(listingController.deleteListing));







// Edit Route
router.get("/:id/edit",
    isLoggedIn,
    wrapAsync(listingController.renderEditForm));






module.exports = router;