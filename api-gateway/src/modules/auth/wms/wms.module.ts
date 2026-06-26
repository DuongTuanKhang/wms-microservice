import { Module } from '@nestjs/common';

import { WmsController } from './wms.controller';

@Module({
  controllers: [WmsController],
})
export class WmsModule {}