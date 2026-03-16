-- Smart Campus Digital Twin PostgreSQL Schema

-- ENUMS
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'STUDENT', 'FACILITY_MANAGER', 'SECURITY_STAFF');
CREATE TYPE "SensorType" AS ENUM ('TEMPERATURE', 'OCCUPANCY', 'ENERGY', 'NOISE');

-- USERS
CREATE TABLE "User" (
    "id" TEXT PRIMARY KEY,
    "email" TEXT UNIQUE NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'STUDENT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- BUILDINGS
CREATE TABLE "Building" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "code" TEXT UNIQUE NOT NULL,
    "description" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "totalFloors" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- ROOMS
CREATE TABLE "Room" (
    "id" TEXT PRIMARY KEY,
    "buildingId" TEXT NOT NULL REFERENCES "Building"("id") ON DELETE CASCADE,
    "name" TEXT NOT NULL,
    "floor" INTEGER NOT NULL,
    "capacity" INTEGER NOT NULL,
    "roomType" TEXT NOT NULL, -- 'CLASSROOM', 'LAB', 'OFFICE', 'RESTROOM'
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- EVENTS
CREATE TABLE "Event" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "roomId" TEXT NOT NULL REFERENCES "Room"("id") ON DELETE RESTRICT,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "organizerId" TEXT NOT NULL REFERENCES "User"("id"),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- ANNOUNCEMENTS
CREATE TABLE "Announcement" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "authorId" TEXT NOT NULL REFERENCES "User"("id"),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- PARKING SLOTS
CREATE TABLE "ParkingLot" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "totalSpots" INTEGER NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- PARKING USAGE (Real-time tracking)
CREATE TABLE "ParkingUsage" (
    "id" TEXT PRIMARY KEY,
    "parkingLotId" TEXT NOT NULL REFERENCES "ParkingLot"("id") ON DELETE CASCADE,
    "occupiedSpots" INTEGER NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- SENSOR DATA (Real-time and historical)
CREATE TABLE "SensorData" (
    "id" TEXT PRIMARY KEY,
    "type" "SensorType" NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "buildingId" TEXT REFERENCES "Building"("id"),
    "roomId" TEXT REFERENCES "Room"("id"),
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CROWD ANALYTICS (AI Pipeline outputs)
CREATE TABLE "CrowdAnalytics" (
    "id" TEXT PRIMARY KEY,
    "buildingId" TEXT REFERENCES "Building"("id"),
    "densityLevel" DOUBLE PRECISION NOT NULL, -- 0.0 to 1.0
    "unusualActivity" BOOLEAN NOT NULL DEFAULT FALSE,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ENERGY USAGE
CREATE TABLE "EnergyUsage" (
    "id" TEXT PRIMARY KEY,
    "buildingId" TEXT NOT NULL REFERENCES "Building"("id"),
    "kilowattHours" DOUBLE PRECISION NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- NAVIGATION NODES
CREATE TABLE "NavigationNode" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "buildingId" TEXT REFERENCES "Building"("id"),
    "floor" INTEGER DEFAULT 0
);

-- NAVIGATION EDGES (Connected Nodes)
CREATE TABLE "NavigationEdge" (
    "id" TEXT PRIMARY KEY,
    "fromNodeId" TEXT NOT NULL REFERENCES "NavigationNode"("id") ON DELETE CASCADE,
    "toNodeId" TEXT NOT NULL REFERENCES "NavigationNode"("id") ON DELETE CASCADE,
    "distance" DOUBLE PRECISION NOT NULL,
    "isAccessible" BOOLEAN NOT NULL DEFAULT TRUE
);
