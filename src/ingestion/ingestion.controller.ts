import { Controller, Post, Body } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { IngestMeterDto } from './dto/ingest-meter.dto';
import { IngestVehicleDto } from './dto/ingest-vehicle.dto';

@Controller('ingestion')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post('meter')
  async ingestMeter(@Body() dto: IngestMeterDto) {
    return this.ingestionService.ingestMeter(dto);
  }

  @Post('vehicle')
  async ingestVehicle(@Body() dto: IngestVehicleDto) {
    return this.ingestionService.ingestVehicle(dto);
  }
}