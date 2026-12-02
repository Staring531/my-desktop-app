import { Controller, Get, Headers, Inject, Query, Res } from '@nestjs/common';
import { SearchService } from './search.service';

type StatusResponse = {
  status(code: number): { json(body: unknown): void };
};

@Controller('api/search')
export class SearchController {
  constructor(@Inject(SearchService) private readonly search: SearchService) {}

  @Get()
  async read(
    @Headers('cookie') cookie: string | undefined,
    @Query('q') q: string | undefined,
    @Res() response: StatusResponse,
  ): Promise<void> {
    const outcome = await this.search.search(cookie, q);
    response.status(outcome.status).json(outcome.body);
  }
}
