import { IsOptional, IsString, IsInt, IsBoolean } from "class-validator";
 import { ApiPropertyOptional } from "@nestjs/swagger";


export class updateLivroDto{
   // Deve ser uma string e o campo não precisa ser enviado na atualização
   //Mas caso ele seja enviado, precisará
   @IsString()
   @IsOptional()  
   @ApiPropertyOptional({
      example: 'Dom Casmurro 2',
      description: 'Novo titulo para o livro'
   }) 
   titulo: string

   @IsString()
   @IsOptional()
   @ApiPropertyOptional({
      example: 'Machado do aço',
      description: 'Novo nome do autor do livro'
   }) 
   autor?: string
    
   // Deve ser booleano e o campo não precisa ser enviado na atualização,
   // Mas caso ele seja enviado, precisará ser true ou false.
   @IsOptional()
   @IsBoolean()
   @ApiPropertyOptional({
      example: false,
      description: 'Atualização de disponibilidade do livro'
   }) 
   disponivel?: boolean

   @IsOptional()
   @IsInt()
   @ApiPropertyOptional({
      example: 2000,
      description: 'Novo Ano de publicação'
   }) 
   ano?: number
}