const createHttpError = require("http-errors");
const { Country, State, City } = require("country-state-city");
const CountryModel = require("../../modles/location/country.modal");
const StateModel = require("../../modles/location/state.modal");
const CityModel = require("../../modles/location/city.modal");
const mongoose = require("mongoose");

exports.getCountries = async (req, res) => {
  const countries = await CountryModel.find({
    isDeleted: false,
    name: "India",
  });
  return res.status(200).json({ countries });
};

exports.getStates = async (req, res) => {
  let { countryId } = req.params;

  if (!countryId) {
    throw createHttpError.BadRequest("CountryId is required");
  }

  const getCountry = await CountryModel.find();

  const country = await CountryModel.findOne({
    _id: countryId,
    isDeleted: false,
    isActive: true,
  });

  if (!country) {
    throw createHttpError.NotFound("Country not found");
  }

  const states = await StateModel.find({
    countryId,
    isDeleted: false,
  });

  return res.status(200).json({ country, states });
};

exports.getCities = async (req, res) => {
  let { countryId, stateId } = req.params;

  if (!countryId) {
    throw createHttpError.BadRequest("CountryId is required");
  }
  if (!stateId) {
    throw createHttpError.BadRequest("StateId is required");
  }
  const country = await CountryModel.findOne({
    _id: countryId,
    isDeleted: false,
    isActive: true,
  });

  if (!country) {
    throw createHttpError.NotFound("Country not found");
  }

  const state = await StateModel.findOne({
    _id: stateId,
    countryId,
    isDeleted: false,
    isActive: true,
  });

  if (!state) {
    throw createHttpError.NotFound("State not found");
  }

  const cities = await CityModel.find({
    countryId,
    stateId,
    isDeleted: false,
  });
  return res.status(200).json({ country, state, cities });
};

exports.syncCountries = async (req, res) => {
  const countries = Country.getAllCountries();
  for (let country of countries) {
    const countryExists = await CountryModel.findOne({
      isoCode: country.isoCode,
    });
    if (!countryExists) {
      await CountryModel.create(country);
    }
  }
  res.status(200).json({ message: "Countries Synced" });
};

exports.syncStates = async (req, res) => {
  const states = State.getAllStates();
  for (let state of states) {
    let countryInfo = await CountryModel.findOne({
      isoCode: state.countryCode,
    });
    if (countryInfo) {
      const stateExists = await StateModel.findOne({
        isoCode: state.isoCode,
        countryId: countryInfo._id,
      });
      if (!stateExists) {
        await StateModel.create({
          ...state,
          countryId: countryInfo._id,
        });
      }
    }
  }
  res.status(200).json({ message: "States Synced" });
};

exports.syncCities = async (req, res) => {
  let cities = City.getAllCities();
  for (let city of cities) {
    let CountyInfo = await CountryModel.findOne({
      isoCode: city.countryCode,
    });
    let stateInfo = await StateModel.findOne({
      isoCode: city.stateCode,
      countryId: CountyInfo._id,
    });

    if (stateInfo) {
      const cityExists = await CityModel.findOne({
        name: city.name,
        stateId: stateInfo._id,
        countryId: CountyInfo._id,
      });
      if (!cityExists) {
        await CityModel.create({
          ...city,
          stateId: stateInfo._id,
          countryId: CountyInfo,
        });
      }
    }
  }
  res.status(200).json({ message: "Cities Synced" });
};

exports.createCountry = async (req, res) => {
  try {
    const {
      name,
      isoCode,
      flag,
      phonecode,
      currency,
      latitude,
      longitude,
      timezones,
    } = req.body;

    // Check if country with the same name already exists
    const countryExists = await CountryModel.findOne({
      name: name?.trim(),
      isDeleted: false,
    });
    if (countryExists) {
      return res
        .status(400)
        .json({ error: "Country with this name already exists" });
    }

    const newCountry = new CountryModel({
      name,
      isoCode,
      flag,
      phonecode,
      currency,
      latitude,
      longitude,
      timezones,
    });
    await newCountry.save();
    res
      .status(201)
      .json({ message: "Country created successfully", country: newCountry });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.createState = async (req, res) => {
  try {
    const { name, isoCode, latitude, longitude } = req.body;
    const { countryId } = req.params;

    if ((!name, !isoCode, !countryId, !latitude, !longitude)) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if state with the same name exists in the same country
    const stateExists = await StateModel.findOne({
      name: name?.trim(),
      countryId,
      isDeleted: false,
    });
    if (stateExists) {
      return res
        .status(400)
        .json({
          error: "State with this name already exists in the selected country",
        });
    }

    const newState = new StateModel({
      name,
      isoCode,
      countryId,
      latitude,
      longitude,
    });
    await newState.save();
    res
      .status(201)
      .json({ message: "State created successfully", state: newState });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.createCity = async (req, res) => {
  try {
    const { name, latitude, longitude } = req.body;
    const { countryId, stateId } = req.params;

    if ((!name, !latitude, !longitude, !countryId, !stateId)) {
      return res.status(400).json({ error: "All fields are required" });
    }
    // Check if city with the same name exists in the same state and country
    const cityExists = await CityModel.findOne({
      name: name?.trim(),
      countryId,
      stateId,
      isDeleted: false,
    });
    if (cityExists) {
      return res
        .status(400)
        .json({
          error:
            "City with this name already exists in the selected state and country",
        });
    }

    const newCity = new CityModel({
      name,
      countryId,
      stateId,
      latitude,
      longitude,
    });
    await newCity.save();
    res
      .status(201)
      .json({ message: "City created successfully", city: newCity });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.toggleCountryActiveStatus = async (req, res) => {
  try {
    const { countryId } = req.params;
    console.log(countryId, "countryId");

    // Find the country by ID
    const country = await CountryModel.findById(countryId);
    if (!country) {
      return res.status(404).json({ error: "Country not found" });
    }

    // Toggle the isActive status
    country.isActive = !country.isActive;
    await country.save();

    res.status(200).json({ message: "Country status updated", country });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.toggleStateActiveStatus = async (req, res) => {
  try {
    const { stateId } = req.params;

    // Find the state by ID
    const state = await StateModel.findById(stateId);
    if (!state) {
      return res.status(404).json({ error: "State not found" });
    }

    // Toggle the isActive status
    state.isActive = !state.isActive;
    await state.save();

    res.status(200).json({ message: "State status updated", state });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.toggleCityActiveStatus = async (req, res) => {
  try {
    const { cityId } = req.params;

    // Find the city by ID
    const city = await CityModel.findById(cityId);
    if (!city) {
      return res.status(404).json({ error: "City not found" });
    }

    // Toggle the isActive status
    city.isActive = !city.isActive;
    await city.save();

    res.status(200).json({ message: "City status updated", city });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteCountryStatus = async (req, res) => {
  try {
    const { countryId } = req.params;
    console.log(countryId, "countryId");

    // Find the country by ID
    const country = await CountryModel.findById(countryId);
    if (!country) {
      return res.status(404).json({ error: "Country not found" });
    }

    // Toggle the isDeleted status
    country.isDeleted = !country.isDeleted;
    await country.save();

    res.status(200).json({ message: "Country deletion status updated", country });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteStateStatus = async (req, res) => {
  try {
    const { stateId } = req.params;

    // Find the state by ID
    const state = await StateModel.findById(stateId);
    if (!state) {
      return res.status(404).json({ error: "State not found" });
    }

    // Toggle the isDeleted status
    state.isDeleted = !state.isDeleted;
    await state.save();

    res.status(200).json({ message: "State deletion status updated", state });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteCityStatus = async (req, res) => {
  try {
    const { cityId } = req.params;

    // Find the city by ID
    const city = await CityModel.findById(cityId);
    if (!city) {
      return res.status(404).json({ error: "City not found" });
    }

    // Toggle the isDeleted status
    city.isDeleted = !city.isDeleted;
    await city.save();

    res.status(200).json({ message: "City deletion status updated", city });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};