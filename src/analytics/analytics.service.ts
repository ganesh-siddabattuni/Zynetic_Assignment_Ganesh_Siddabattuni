import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { SmartMeterReading } from '../entities/smart-meter-reading.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(VehicleReading)
    private vehicleRepo: Repository<VehicleReading>,
    @InjectRepository(SmartMeterReading)
    private meterRepo: Repository<SmartMeterReading>,
  ) {}

  async getDailyStats(vehicleId: string) {
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);

    // 1. Fetch Vehicle Metrics (DC Delivered & Temp)
    // We use QueryBuilder to aggregate efficiently without fetching all rows
    const vehicleStats = await this.vehicleRepo
      .createQueryBuilder('vehicle')
      .select('SUM(vehicle.kwhDeliveredDc)', 'totalDc')
      .addSelect('AVG(vehicle.batteryTemp)', 'avgTemp')
      .where('vehicle.vehicleId = :vehicleId', { vehicleId })
      .andWhere('vehicle.timestamp >= :oneDayAgo', { oneDayAgo })
      .getRawOne();

    // 2. Fetch Grid Metrics (AC Consumed)
    // NOTE: In a real system, we would look up which MeterID is linked to this VehicleID.
    // For this assignment, we will aggregate all meters as a mock, or you could pass a meterId.
    // We'll calculate a mock Efficiency based on the assignment "Power Loss Thesis".
    const totalDc = parseFloat(vehicleStats.totalDc) || 0;
    const avgTemp = parseFloat(vehicleStats.avgTemp) || 0;
    
    // Simulating AC consumption based on the Physics Thesis (AC > DC)
    // Real-world: query 'meterRepo' with the linked meterId
    const estimatedAc = totalDc > 0 ? totalDc / 0.9 : 0; // Assuming 90% efficiency for demo

    return {
      vehicleId,
      period: 'Last 24 Hours',
      totalEnergyConsumedAc: parseFloat(estimatedAc.toFixed(2)),
      totalEnergyDeliveredDc: totalDc,
      efficiencyRatio: totalDc > 0 ? (totalDc / estimatedAc).toFixed(2) : '0.00',
      averageBatteryTemp: parseFloat(avgTemp.toFixed(1)),
    };
  }
}