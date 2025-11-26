const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// here we are listing fleets
const listFleets = async (req, res) => {
  try {
    const ownerId = 1;

    const fleets = await prisma.fleets.findMany({
      where: { owner_id: ownerId }
    });

    return res.json({
      success: true,
      message: 'fleet_listed',
      data: fleets
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Could not list fleets'
    });
  }
};
const storeFleet = async (req, res) => {
  try {
    console.log('Incoming request body:', req.body); // to debug

    const ownerId = 1;
    const {
      vehicle_type,
      car_color,
      brand,
      model,
      custom_make,
      custom_model,
      license_number
    } = req.body;

    // Converting all inputs to strings to avoid Prisma type errors
    const fleet = await prisma.fleets.create({
      data: {
        owner_id: ownerId,
        vehicle_type: vehicle_type ? String(vehicle_type) : null,
        car_color: car_color ? String(car_color) : null,
        brand: brand ? String(brand) : null,
        model: model ? String(model) : null,
        custom_make: custom_make ? String(custom_make) : null,
        custom_model: custom_model ? String(custom_model) : null,
        license_number: license_number ? String(license_number) : null
      }
    });

    console.log('Fleet created:', fleet); // for debugging

    return res.status(201).json({
      success: true,
      message: 'fleet_created',
      data: fleet
    });

  } catch (error) {
    console.error(" Prisma Error:", error);
    return res.status(500).json({
      success: false,
      message: 'Could not create fleet',
      error: error.message
    });
  }
};

const listDrivers = async (req, res) => {
  try {
    const ownerId = "1"; // it must be string

    const drivers = await prisma.drivers.findMany({
      where: { owner_id: ownerId }
    });

    res.json({
      success: true,
      message: 'drivers_listed',
      data: drivers
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Could not list drivers'
    });
  }
};

const assignDriver = async (req, res) => {
  try {
    const fleetId = Number(req.params.fleetId); // simple_id in database

    const fleet = await prisma.fleets.findUnique({
      where: { simple_id: fleetId }
    });
    if (!fleet) return res.status(404).json({ success: false, message: "Fleet not found" });

    const driverUniqueId = Number(req.body.driver_id); // we convert it to number
    if (!driverUniqueId) return res.status(400).json({ success: false, message: "driver_id is required" });

    const driver = await prisma.drivers.findUnique({
      where: { id: driverUniqueId }
    });
    if (!driver) return res.status(404).json({ success: false, message: "Driver not found" });

    const updatedDriver = await prisma.drivers.update({
      where: { id: driver.id },
      data: { fleet_id: String(fleet.simple_id) }
    });

    res.json({ success: true, message: "Driver assigned", data: updatedDriver });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Could not assign driver", error: error.message });
  }
};

// this is for Needed documents
const neededDocuments = async (req, res) => {
  try {
    const documents = [];
    return res.json({
      success: true,
      message: 'documents_listed',
      data: documents
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Could not fetch documents'
    });
  }
};

module.exports = {
  listFleets,
  storeFleet,
  listDrivers,
  assignDriver,
  neededDocuments
};
