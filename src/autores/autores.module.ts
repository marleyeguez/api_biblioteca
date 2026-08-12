import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { AutoresController } from './autores.controller';
import { AutoresService } from './autores.service';

@Module({
     imports: [DatabaseModule],
      controllers: [AutoresController],
      providers: [AutoresService]
})
export class AutoresModule {}
