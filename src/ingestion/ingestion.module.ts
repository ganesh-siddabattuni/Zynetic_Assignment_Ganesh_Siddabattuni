import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionService } from './ingestion.service';
import { IngestionController } from './ingestion.controller';
import { SmartMeterReading } from '../entities/smart-meter-reading.entity';
import { SmartMeterStatus } from '../entities/smart-meter-status.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { VehicleStatus } from '../entities/vehicle-status.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SmartMeterReading,
      SmartMeterStatus,
      VehicleReading,
      VehicleStatus,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}