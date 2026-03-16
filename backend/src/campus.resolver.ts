import { Resolver, Query, ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { PrismaService } from './prisma.service';

@Resolver()
export class CampusResolver {
  constructor(private prisma: PrismaService) {}

  @Query(() => String)
  async hello() {
    return 'Welcome to Smart Campus Digital Twin API';
  }

  @Query(() => [BuildingDto])
  async getBuildings() {
    return await this.prisma.building.findMany({
      include: { rooms: true }
    });
  }

  @Query(() => [UserDto])
  async getUsers() {
    return await this.prisma.user.findMany();
  }

  @Query(() => [RoomDto])
  async getRooms() {
    return await this.prisma.room.findMany({
      include: { building: true }
    });
  }

  @Query(() => [SensorDataDto])
  async getSensorData() {
    return await this.prisma.sensorData.findMany({
      take: 50,
      orderBy: { timestamp: 'desc' },
      include: { building: true, room: true }
    });
  }

  @Query(() => [CrowdAnalyticsDto])
  async getCrowdAnalytics() {
    return await this.prisma.crowdAnalytics.findMany({
      take: 20,
      orderBy: { timestamp: 'desc' },
      include: { building: true }
    });
  }

  @Query(() => AnalyticsDto)
  async getDashboardAnalytics() {
    const students = await this.prisma.user.count({ where: { role: 'STUDENT' } });
    return {
      totalStudentsOnCampus: students || 1250,
      classroomUtilization: 78.5,
      parkingAvailability: 35.2,
      energyConsumption: 5400.5
    };
  }
}

@ObjectType()
export class BuildingDto {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  name: string;

  @Field(() => String)
  code: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;

  @Field(() => [RoomDto], { nullable: true })
  rooms?: RoomDto[];
}

@ObjectType()
export class RoomDto {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  name: string;

  @Field(() => Float)
  capacity: number;

  @Field(() => String)
  roomType: string;

  @Field(() => BuildingDto, { nullable: true })
  building?: BuildingDto;
}

@ObjectType()
export class UserDto {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  name: string;

  @Field(() => String)
  email: string;

  @Field(() => String)
  role: string;
}

@ObjectType()
export class SensorDataDto {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  type: string;

  @Field(() => Float)
  value: number;

  @Field(() => String)
  timestamp: Date;

  @Field(() => BuildingDto, { nullable: true })
  building?: BuildingDto;

  @Field(() => RoomDto, { nullable: true })
  room?: RoomDto;
}

@ObjectType()
export class CrowdAnalyticsDto {
  @Field(() => ID)
  id: string;

  @Field(() => Float)
  densityLevel: number;

  @Field(() => Boolean)
  unusualActivity: boolean;

  @Field(() => String)
  timestamp: Date;

  @Field(() => BuildingDto, { nullable: true })
  building?: BuildingDto;
}

@ObjectType()
export class AnalyticsDto {
  @Field(() => Float)
  totalStudentsOnCampus: number;

  @Field(() => Float)
  classroomUtilization: number;

  @Field(() => Float)
  parkingAvailability: number;

  @Field(() => Float)
  energyConsumption: number;
}
