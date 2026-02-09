import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { SmartMeterReading } from '../entities/smart-meter-reading.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VehicleReading, SmartMeterReading])],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}