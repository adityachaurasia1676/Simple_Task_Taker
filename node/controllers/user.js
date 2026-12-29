const User = require("../models/user");

function queryHandler(query) {
  const filter = {};

  for (const key in query) {
    if (key === "gender") {
      filter.gender = { $eq: query[key] };
    }
    if (key === "amax") {
      filter.age = { ...filter.age, $lte: query[key] };
    }
    if (key === "amin") {
      filter.age = { ...filter.age, $gte: query[key] };
    }
    if (key === "address") {
      filter["address.city"] = { $eq: query[key] };
    }
  }

  return filter;
}

exports.getUser = async function (req, res) {
  try {
    const users = await User.find();
    res.send(users);
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to fetch users");
  }
};

exports.addUser = async function (req, res) {
  try {
    await User.create(req.body);
    res.send("Added");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to add user");
  }
};

exports.updateUser = async function (req, res) {
  try {
    const { id } = req.params;
    if (req.body.address) {
      await User.updateOne(
        {
          _id: id,
        },
        {
          $push: {
            address: req.body.address,
          },
        },
      );

      return res.send("Address Updated");
    }
    await User.findByIdAndUpdate(id, req.body);
    res.send("Updated");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to update user");
  }
};

exports.deleteUser = async function (req, res) {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.send("Deleted");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to delete user");
  }
};

exports.getDataByFilter = async function (req, res) {
  try {
    const filters = queryHandler(req.query);
    const users = await User.find(filters);
    res.send(users);
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to fetch filtered users");
  }
};
