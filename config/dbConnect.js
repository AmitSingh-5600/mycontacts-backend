const mongoose = require("mongoose");
const uri = process.env.CONNECTION_STRING;

const clientOptions = {
  serverApi: { version: "1", strict: true, deprecationErrors: true },
};

async function dbConnect() {
  try {
    const connetct = await mongoose.connect(
      uri.replace("<db_password>", process.env.PASSWORD),
      clientOptions,
    );

    console.log(connetct.connection.host);
    console.log(connetct.connection.name);
    console.log("connected to the database");
  } catch (err) {
    console.log("Error in connecting to the database", err);
    process.exit(1);
  }
}

module.exports = dbConnect;
