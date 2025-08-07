import { UserRole } from "@prisma/client";
import env from "../../config";
import { hashedPasswordBeforeSaveToDb } from "../../utils/encryption";
import prisma from "../../utils/prisma.utils";

const seedAdminUser = {
  firstName: "Super",
  lastName: "Admin",
  email: env.ADMIN_EMAIL,
  role: UserRole.SUPER_ADMIN,
  isVerified: true,
  password: env.ADMIN_PASSWORD,
};

const seedAdmin = async () => {
  // when database is connected, we will check who is super admin
  const admin = await prisma.user.findFirst({
    where: {
      email: env.ADMIN_EMAIL,
      role: UserRole.SUPER_ADMIN,
    },
  });

  if (!admin) {
    const adminObjReplica = { ...seedAdminUser };

    let { password, ...rest } = adminObjReplica;
    password = await hashedPasswordBeforeSaveToDb(password);
    console.log("🔍 No admin found, Creating a new admin by seeding..");
    await prisma.user.create({
      data: {
        ...rest,
        password,
      },
    });
  }
};

export default seedAdmin;
