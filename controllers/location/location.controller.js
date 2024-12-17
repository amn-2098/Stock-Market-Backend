const createHttpError = require("http-errors");
const { Country, State, City } = require("country-state-city");
const CountryModel = require("../../modules/location/country.modal")
const StateModel = require("../../modules/location/state.modal")
const CityModel = require("../../modules/location/city.modal");
const mongoose = require("mongoose");


exports.getCountries = async (req, res) => {
	const countries = await CountryModel.find({
		isActive: true,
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

    const getCountry = await CountryModel.find()
    console.log(getCountry,"getCountry")

	const country = await CountryModel.findOne({
		_id: countryId,
		isDeleted: false,
		isActive: true,
	});

    console.log(country,"country")

	if (!country) {
		throw createHttpError.NotFound("Country not found");
	}

	const states = await StateModel.find({
		countryId,
		isActive: true,
		isDeleted: false,
	});

    console.log(states,"states")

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
		isActive: true,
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
