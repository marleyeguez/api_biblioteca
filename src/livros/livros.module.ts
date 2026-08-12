import { Module } from '@nestjs/common';
import { LivrosController } from './livros.controller';
import { LivrosService } from './livros.service';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  // Importamoso DataBseModule porque o livrosService Precisará acessar o banco.
  imports: [DatabaseModule],
  controllers: [LivrosController],
  providers: [LivrosService]
})
export class LivrosModule {}
