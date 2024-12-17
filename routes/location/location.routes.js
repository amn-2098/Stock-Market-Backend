const { Router } = require("express");
const asyncHandler = require("express-async-handler");
const router = Router();
const RegionController = require("../../controllers/location/location.controller");

router
	.route("/countries")
	.get(asyncHandler(RegionController.getCountries))
	.post(asyncHandler(RegionController.syncCountries));

router
	.route("/countries/states")
	.post(asyncHandler(RegionController.syncStates));

router
	.route("/:countryId/states")
	.get(asyncHandler(RegionController.getStates));

router
	.route("/countries/states/cities")
	.post(asyncHandler(RegionController.syncCities));
router
	.route("/:countryId/:stateId/cities")
	.get(asyncHandler(RegionController.getCities));

module.exports = router;
