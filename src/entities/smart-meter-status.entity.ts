import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity()
export class SmartMeterStatus {
  @PrimaryColumn() // meterId is the Primary Key, ensuring one row per meter
  meterId: string;

  @Column('float')
  lastKwhConsumedAc: number;

  @Column('float')
  lastVoltage: number;

  @Column('timestamp')
  lastUpdated: Date;
}