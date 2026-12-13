import { Controller, Get, Version } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Application')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('status')
  @Version('1')
  @ApiOperation({ summary: 'Return API status information' })
  getStatus() {
    return this.appService.getStatus();
  }
}