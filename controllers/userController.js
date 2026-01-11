const users = require("../data/userStore");

const getUser = (req, res) => {
  const { id } = req.params;

  const user = users.find((u) => u.email === id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
};

const updateUser = (req, res) => {
  const { id } = req.params;
  const { password } = req.body;

  const user = users.find((u) => u.email === id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  user.password = password;

  res.status(200).json({
    success: true,
    message: "User updated successfully",
  });
};

const deleteUser = (req, res) => {
  const { id } = req.params;

  const index = users.findIndex((u) => u.email === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  users.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "User deleted successfully",
  });
};

module.exports = { getUser, updateUser, deleteUser };
