export type TvlPoint = {
  date: string;        
  depositTvl: number;
  borrowTvl: number;
};

export type ApyPoint = {
  date: string;
  depositApy: number;
  borrowApy: number; 
};

export type TvlResponse = {
  days: number;
  tokenSymbol: string;
  avgDepositTvl: number;
  avgBorrowTvl: number;
  chartData: TvlPoint[];
  lastUpdated: string; 
};

export type ApyResponse = {
  tokenSymbol: string;
  days: number;
  avgDepositApy: number;
  avgBorrowApy: number;
  chartData: ApyPoint[];
  lastUpdated: string;
};
