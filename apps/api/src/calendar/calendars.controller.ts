import { Controller, Get, Headers, Inject, Param, Query, Res } from '@nestjs/common';
import { CalendarService } from './calendar.service';

type StatusResponse = {
  status(code: number): { json(body: unknown): void };
};

@Controller('api/calendars')
export class CalendarsController {
  constructor(@Inject(CalendarService) private readonly calendars: CalendarService) {}

  @Get(':username')
  async read(
    @Headers('cookie') cookie: string | undefined,
    @Param('username') username: string,
    @Query('from') from: string | undefined,
    @Query('to') to: string | undefined,
    @Res() response: StatusResponse,
  ): Promise<void> {
    const outcome = await this.calendars.readByUsername(cookie, username, from, to);
    response.status(outcome.status).json(outcome.body);
  }
}
