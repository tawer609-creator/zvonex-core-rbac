import { Controller, Post, UseGuards, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiHeader, ApiBearerAuth } from '@nestjs/swagger';
import { CheckPermissions, Action, Subject } from '../../common/decorators/permissions.decorator';
import { PermissionsGuard } from '../../common/guards/permissions.guard';

@ApiTags('Billing (Биллинг)')
@ApiBearerAuth()
@ApiHeader({ 
  name: 'x-company-id', 
  description: 'ID компании для изоляции данных (Multi-tenancy)' 
})
@UseGuards(PermissionsGuard)
@Controller('billing')
export class BillingController {
  
  @Post('top-up')
  @ApiOperation({ summary: 'Пополнение баланса (только для ролей с доступом к финансам)' })
  @CheckPermissions({ action: Action.UPDATE, subject: Subject.BILLING })
  async topUp(@Body() amountDto: any) {
    // В этом месте будет логика интеграции с платежным шлюзом
    return { 
      status: 'pending', 
      message: 'Запрос на оплату сформирован. Ожидаем подтверждения транзакции.' 
    };
  }
}