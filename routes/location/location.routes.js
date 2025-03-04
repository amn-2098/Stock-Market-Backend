const { Router } = require("express");
const asyncHandler = require("express-async-handler");
const router = Router();
const RegionController = require("../../controllers/location/location.controller");

router
  .route("/countries")
  .get(asyncHandler(RegionController.getCountries)) // Get all countries
  .post(asyncHandler(RegionController.syncCountries)) // Sync countries
  .put(asyncHandler(RegionController.createCountry)); // Create Country

router
  .route("/countries/:countryId")
  .patch(asyncHandler(RegionController.toggleCountryActiveStatus));

// Delete route to update country's deletion status
router
  .route("/countries/:countryId/delete")
  .delete(asyncHandler(RegionController.deleteCountryStatus));

// States Routes
router
  .route("/countries/states")
  .post(asyncHandler(RegionController.syncStates)); // Sync states

router
  .route("/:countryId/states")
  .get(asyncHandler(RegionController.getStates)) // Get all states of a country
  .post(asyncHandler(RegionController.createState)); // Create a new state

router
  .route("/states/:stateId")
  .patch(asyncHandler(RegionController.toggleStateActiveStatus)); // Toggle state active status

// Delete route to update state's deletion status
router
  .route("/states/:stateId/delete")
  .delete(asyncHandler(RegionController.deleteStateStatus));

// Cities Routes
router
  .route("/countries/states/cities")
  .post(asyncHandler(RegionController.syncCities)); // Sync cities

router
  .route("/:countryId/:stateId/cities")
  .get(asyncHandler(RegionController.getCities)) // Get all cities of a state
  .post(asyncHandler(RegionController.createCity)); // Create a new city

router
  .route("/cities/:cityId")
  .patch(asyncHandler(RegionController.toggleCityActiveStatus)); // Toggle city active status

// Delete route to update city's deletion status
router
  .route("/cities/:cityId/delete")
  .delete(asyncHandler(RegionController.deleteCityStatus));

module.exports = router;