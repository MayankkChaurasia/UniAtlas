import { PrismaClient, UserRole, SensorType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Upsert Users
  const users = [
    { email: 'admin@campus.edu', name: 'Admin User', role: UserRole.ADMIN, password: 'hashed_password' },
    { email: 'student1@campus.edu', name: 'John Doe', role: UserRole.STUDENT, password: 'hashed_password' },
    { email: 'manager@campus.edu', name: 'Facility Manager', role: UserRole.FACILITY_MANAGER, password: 'hashed_password' },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user,
    });
  }

  // Buildings
  const building1 = await prisma.building.upsert({
    where: { code: 'MLIB' },
    update: {},
    create: {
      name: 'Main Library',
      code: 'MLIB',
      latitude: 40.7128,
      longitude: -74.006,
      totalFloors: 5,
    },
  });

  const building2 = await prisma.building.upsert({
    where: { code: 'SCI' },
    update: {},
    create: {
      name: 'Science Block',
      code: 'SCI',
      latitude: 40.7138,
      longitude: -74.005,
      totalFloors: 3,
    },
  });

  // Rooms
  const room1 = await prisma.room.create({
    data: {
      buildingId: building1.id,
      name: 'Reading Room A',
      floor: 1,
      capacity: 100,
      roomType: 'PUBLIC',
    },
  });

  // Sensors
  await prisma.sensorData.createMany({
    data: [
      { type: SensorType.TEMPERATURE, value: 22.5, buildingId: building1.id, roomId: room1.id },
      { type: SensorType.ENERGY, value: 450.2, buildingId: building1.id },
      { type: SensorType.OCCUPANCY, value: 45, buildingId: building1.id, roomId: room1.id },
    ],
  });

  // Crowd Analytics
  await prisma.crowdAnalytics.create({
    data: {
      buildingId: building1.id,
      densityLevel: 0.65,
      unusualActivity: false,
    },
  });

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
