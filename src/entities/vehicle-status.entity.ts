import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity()
export class VehicleStatus {
  @PrimaryColumn()
  vehicleId: string;

  @Column('float')
  currentSoc: number;

  @Column('float')
  currentKwhDeliveredDc: number;

  @Column('float')
  currentBatteryTemp: number;

  @Column('timestamp')
  lastUpdated: Date;
}