const {MongoClient} = require("mongodb");
const url = "mongodb://0.0.0.0:27017";
const client = new MongoClient(url);

async function dbConnection()
{
    let result = await client.connect();
    database = result.db("feeprojectLoginandSignUp");
    return database.collection("UserRecords");
}
module.exports = dbConnection;