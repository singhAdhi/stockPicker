import YahooFinance from "yahoo-finance2";
const yf = new YahooFinance({ suppressNotices: ["ripHistorical","yahooSurvey"] });
const start = new Date(Date.now() - 1000*60*60*24*30);
const end = new Date();
try {
  const res = await yf.chart('RELIANCE.NS', { period1: start, period2: end, interval: '1d' });
  console.log(JSON.stringify(res, null, 2).slice(0, 4000));
} catch (err) {
  console.error('ERROR', err);
  process.exit(1);
}
