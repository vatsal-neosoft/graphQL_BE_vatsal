const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const resolvers = {
  Query: {
    users: async (_, {page, limit}) => {
      const skip = (page-1) * limit;

      const users = await User.find()
      .skip(skip)
      .limit(limit)
      .sort({createdAt: -1});

      const totalCount = await User.countDocuments();

      return {users, totalCount};
    },

    user: async (_, { id }) => {
      return await User.findById(id);
    },
  },

  Mutation: {

    register: async (_, { name, email, password, age }) => {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age,
      role: 'USER',
    });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role, },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return { token, user };
  },

  login: async (_, { email, password }) => {
    const user = await User.findOne({ email });
    if (!user) throw new Error("User not found");

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new Error("Invalid password");

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role, },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return { token, user };
  },

    addUser: async (_, args, context) => {
    if (!context.user) throw new Error("Unauthorized");
     if (context.user.role !== 'ADMIN') {
        throw new Error('Forbidden');
    }
    return await User.create(args);
  },


    updateUser: async (_, args, context) => {
    if (!context.user) throw new Error("Unauthorized");
    return await User.findByIdAndUpdate(args.id, args, { new: true });
  },

    deleteUser: async (_, { id }, context) => {
    if (!context.user) throw new Error("Unauthorized");
    await User.findByIdAndDelete(id);
    return true;
  },
  },
};

module.exports = resolvers;

