import {
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';

const WMS_BASE_URL = 'http://localhost:5002';

@Controller()
export class WmsController {
  @Get('products')
  async getProducts() {
    return this.forwardGet('/products');
  }

  @Post('products')
  async createProduct(@Body() body: unknown) {
    return this.forwardPost('/products', body);
  }

  @Get('warehouses')
  async getWarehouses() {
    return this.forwardGet('/warehouses');
  }

  @Post('warehouses')
  async createWarehouse(@Body() body: unknown) {
    return this.forwardPost('/warehouses', body);
  }

  @Get('inventory')
  async getInventory() {
    return this.forwardGet('/inventory');
  }

  @Post('inventory')
  async createInventory(@Body() body: unknown) {
    return this.forwardPost('/inventory', body);
  }

  @Post('receipt')
  async createReceipt(@Body() body: unknown) {
    return this.forwardPost('/receipt', body);
  }

  @Post('outbound')
  async createOutbound(@Body() body: unknown) {
    return this.forwardPost('/outbound', body);
  }

  @Get('stock-history')
  async getStockHistory() {
    return this.forwardGet('/stock-history');
  }

  private async forwardGet(path: string) {
    const response = await fetch(`${WMS_BASE_URL}${path}`);

    return response.json();
  }

  private async forwardPost(
    path: string,
    body: unknown,
  ) {
    const response = await fetch(`${WMS_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    return response.json();
  }
}