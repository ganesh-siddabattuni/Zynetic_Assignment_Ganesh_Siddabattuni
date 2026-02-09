import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Import your entities
import { SmartMeterReading } from './entities/smart-meter-reading.entity';
import { SmartMeterStatus } from './entities/smart-meter-status.entity';
import { VehicleReading } from './entities/vehicle-reading.entity';
import { VehicleStatus } from './entities/vehicle-status.entity';
import { IngestionModule } from './ingestion/ingestion.module';
import { AnalyticsModule } from './analytics/analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot(), // Loads .env file
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? '5432', 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [
        SmartMeterReading, 
        SmartMeterStatus, 
        VehicleReading, 
        VehicleStatus
      ],
      synchronize: true, // Auto-creates tables (Disable in production!)
    }), IngestionModule, AnalyticsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}