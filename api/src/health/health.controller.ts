import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  HealthCheck,
  HealthCheckService,
  HealthCheckResult,
} from '@nestjs/terminus';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Health')
@Controller({ path: 'health', version: '1' })
export class HealthController {
  constructor(
    private readonly healthCheckService: HealthCheckService,
    private readonly configService: ConfigService,
  ) {}

  @Get()
  @HealthCheck()
  @ApiOperation({ summary: 'Check API liveness and configuration status' })
  check(): Promise<HealthCheckResult> {
    return this.healthCheckService.check([
      () => {
      return Promise.resolve({
        app: {
          status: 'up',
          environment: this.configService.getOrThrow<string>('nodeEnv'),
          uptimeSeconds: Math.floor(process.uptime()),
          timestamp: new Date().toISOString(),
        },
      });
      },
    ]);
  }
}
