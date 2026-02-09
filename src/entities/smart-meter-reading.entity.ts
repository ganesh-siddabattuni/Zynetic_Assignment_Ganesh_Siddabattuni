import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity()
@Index(['meterId', 'timestamp']) // Optimize for time-range queries
export class SmartMeterReading {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column('timestamp')
  timestamp: Date;
}