import bcrypt from "bcryptjs";
// hash password
export const hashPassword = async (plainPassword) => {
      const salt = await bcrypt.genSalt(10);
      return bcrypt.hash(plainPassword, salt);
};
// login to compare password
export const comparePassword = async(plainPassword, hashedPassword) => {
    return bcrypt.compare(plainPassword, hashedPassword);
};