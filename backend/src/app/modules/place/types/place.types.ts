import { Prisma } from "@prisma/client";

export type T_OpeningHour = {
  dayName: string;
  startTime: string;
  endTime: string;
  isClosed: boolean;
};

export type GroupByCountry = Prisma.PickEnumerable<
  Prisma.PlaceGroupByOutputType,
  "country"[]
> & {
  _count: {
    city: number;
  };
};
