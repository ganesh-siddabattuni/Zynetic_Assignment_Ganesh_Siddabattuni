import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IngestMeterDto } from './dto/ingest-meter.dto';
import { IngestVehicleDto } from './dto/ingest-vehicle.dto';
import { SmartMeterReading } from '../entities/smart-meter-reading.entity';
import { SmartMeterStatus } from '../entities/smart-meter-status.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { VehicleStatus } from '../entities/vehicle-status.entity';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(SmartMeterReading)
    private meterReadingRepo: Repository<SmartMeterReading>,
    @InjectRepository(SmartMeterStatus)
    private meterStatusRepo: Repository<SmartMeterStatus>,
    @InjectRepository(VehicleReading)
    private vehicleReadingRepo: Repository<VehicleReading>,
    @InjectRepository(VehicleStatus)
    private vehicleStatusRepo: Repository<VehicleStatus>,
  ) {}

  async ingestMeter(data: IngestMeterDto) {
    // 1. Cold Store: Append to history (INSERT) [cite: 28]
    await this.meterReadingRepo.save({
        meterId: data.meterId,
        kwhConsumedAc: data.kwhConsumedAc,
        voltage: data.voltage,
        timestamp: data.timestamp,
    });

    // 2. Hot Store: Update current status (UPSERT) [cite: 29]
    // We save directly; if the ID exists, it updates.
    await this.meterStatusRepo.save({
        meterId: data.meterId,
        lastKwhConsumedAc: data.kwhConsumedAc,
        lastVoltage: data.voltage,
        lastUpdated: data.timestamp as any,
    });

    return { status: 'success', type: 'meter' };
  }

  async ingestVehicle(data: IngestVehicleDto) {
    // 1. Cold Store: Append to history [cite: 28]
    await this.vehicleReadingRepo.save({
        vehicleId: data.vehicleId,
        soc: data.soc,
        kwhDeliveredDc: data.kwhDeliveredDc,
        batteryTemp: data.batteryTemp,
        timestamp: data.timestamp,
    });

    // 2. Hot Store: Update current status [cite: 29]
    await this.vehicleStatusRepo.save({
        vehicleId: data.vehicleId,
        currentSoc: data.soc,
        currentKwhDeliveredDc: data.kwhDeliveredDc,
        currentBatteryTemp: data.batteryTemp,
        lastUpdated: data.timestamp as any,
    });

    return { status: 'success', type: 'vehicle' };
  }
}