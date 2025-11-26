const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class FleetDriversController {
  
  // here we are adding a driver
  async addDriver(req, res) {
    try {
      const { name, mobile, email, owner_id } = req.body;

      if (!name || !mobile) {
        return res.status(400).json({
          success: false,
          message: "Name and Mobile are required"
        });
      }

      const driver = await prisma.drivers.create({
        data: {
          name: String(name),
          mobile: String(mobile),
          email: email ? String(email) : null,
          user_id: Number(owner_id)   // required field in DB
        }
      });

      return res.json({
        success: true,
        message: "Driver added successfully",
        data: driver
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Server Error",
        error: error.message
      });
    }
  }

  // DELETE DRIVER
  async deleteDriver(req, res) {
    try {
      const driverId = Number(req.params.driverId);

      const driver = await prisma.drivers.findUnique({
        where: { id: driverId }
      });

      if (!driver) {
        return res.status(404).json({
          success: false,
          message: "Driver not found"
        });
      }

      await prisma.drivers.delete({
        where: { id: driverId }
      });

      return res.json({
        success: true,
        message: "Driver deleted successfully"
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Could not delete driver"
      });
    }
  }
}

module.exports = new FleetDriversController();
