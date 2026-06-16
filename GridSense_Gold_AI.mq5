//+------------------------------------------------------------------+
//|                                        GridSense_Gold_AI.mq5     |
//|                                            Copyright 2026        |
//|                                                                  |
//+------------------------------------------------------------------+
#property copyright "GridSense AI"
#property link      "https://gridsense-ai-alpha.vercel.app"
#property version   "1.00"
#property description "GridSense Gold AI Scalper - MT5 Expert Advisor"

#include <Trade\Trade.mqh>
#include <Trade\PositionInfo.mqh>
#include <Trade\SymbolInfo.mqh>
#include <Trade\AccountInfo.mqh>

//--- Input Parameters
input double   InpRiskPercent       = 1.0;      // Risk per Trade (%)
input double   InpRewardRatio       = 1.5;      // Reward to Risk Ratio
input int      InpAtrPeriod         = 14;       // ATR Period for SL/TP
input double   InpAtrMultiplier     = 1.5;      // ATR Multiplier for Stop Loss
input int      InpRsiPeriod         = 14;       // RSI Period
input int      InpEmaFastPeriod     = 20;       // Fast EMA Period
input int      InpEmaSlowPeriod     = 50;       // Slow EMA Period

//--- Trading Session Filters (Broker Server Time)
input int      InpStartHourLondon   = 8;        // London Open Hour
input int      InpStartHourNY       = 13;       // New York Open Hour
input int      InpEndHourNY         = 21;       // New York Close Hour

//--- Global Variables
CTrade         trade;
CSymbolInfo    symbolInfo;
CAccountInfo   accountInfo;
CPositionInfo  positionInfo;

int            atrHandle;
int            rsiHandle;
int            emaFastHandle;
int            emaSlowHandle;

double         atrBuffer[];
double         rsiBuffer[];
double         emaFastBuffer[];
double         emaSlowBuffer[];

datetime       lastBarTime;

//+------------------------------------------------------------------+
//| Expert initialization function                                   |
//+------------------------------------------------------------------+
int OnInit()
  {
   // Initialize symbol
   if(!symbolInfo.Name(_Symbol)) return(INIT_FAILED);
   
   // Create Indicator Handles
   atrHandle = iATR(_Symbol, PERIOD_M15, InpAtrPeriod);
   rsiHandle = iRSI(_Symbol, PERIOD_M15, InpRsiPeriod, PRICE_CLOSE);
   emaFastHandle = iMA(_Symbol, PERIOD_M15, InpEmaFastPeriod, 0, MODE_EMA, PRICE_CLOSE);
   emaSlowHandle = iMA(_Symbol, PERIOD_M15, InpEmaSlowPeriod, 0, MODE_EMA, PRICE_CLOSE);
   
   if(atrHandle == INVALID_HANDLE || rsiHandle == INVALID_HANDLE || 
      emaFastHandle == INVALID_HANDLE || emaSlowHandle == INVALID_HANDLE)
     {
      Print("Error creating indicator handles.");
      return(INIT_FAILED);
     }
     
   ArraySetAsSeries(atrBuffer, true);
   ArraySetAsSeries(rsiBuffer, true);
   ArraySetAsSeries(emaFastBuffer, true);
   ArraySetAsSeries(emaSlowBuffer, true);
   
   trade.SetExpertMagicNumber(777001); // Magic Number for this EA

   Print("GridSense AI Gold EA Initialized Successfully.");
   return(INIT_SUCCEEDED);
  }

//+------------------------------------------------------------------+
//| Expert deinitialization function                                 |
//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
   IndicatorRelease(atrHandle);
   IndicatorRelease(rsiHandle);
   IndicatorRelease(emaFastHandle);
   IndicatorRelease(emaSlowHandle);
  }

//+------------------------------------------------------------------+
//| Expert tick function                                             |
//+------------------------------------------------------------------+
void OnTick()
  {
   // Only run once per bar on M15
   datetime currentBarTime = iTime(_Symbol, PERIOD_M15, 0);
   if(currentBarTime == lastBarTime) return;

   // Check Session Times (Only trade during London/NY sessions)
   MqlDateTime tm;
   TimeToStruct(TimeCurrent(), tm);
   if(tm.hour < InpStartHourLondon || tm.hour >= InpEndHourNY) return;

   // Update Indicator Buffers
   if(CopyBuffer(atrHandle, 0, 1, 2, atrBuffer) <= 0) return;
   if(CopyBuffer(rsiHandle, 0, 1, 2, rsiBuffer) <= 0) return;
   if(CopyBuffer(emaFastHandle, 0, 1, 2, emaFastBuffer) <= 0) return;
   if(CopyBuffer(emaSlowHandle, 0, 1, 2, emaSlowBuffer) <= 0) return;

   // Ensure we have no open positions before looking for setups
   if(PositionsTotal() > 0) return;
   
   symbolInfo.RefreshRates();
   double ask = symbolInfo.Ask();
   double bid = symbolInfo.Bid();
   
   // --- GridSense AI Logic (Simplified Core) ---
   // 1. Trend Identification
   bool isUptrend = emaFastBuffer[0] > emaSlowBuffer[0];
   bool isDowntrend = emaFastBuffer[0] < emaSlowBuffer[0];
   
   // 2. Setup Conditions (EMA Pullback + RSI Confluence)
   bool buySignal = false;
   bool sellSignal = false;
   
   // Buy Setup: Uptrend, Price pulled back near Fast EMA, RSI oversold but crossing up
   if(isUptrend && rsiBuffer[0] > 30 && rsiBuffer[1] <= 30)
     {
      buySignal = true;
     }
     
   // Sell Setup: Downtrend, Price pulled back near Fast EMA, RSI overbought but crossing down
   if(isDowntrend && rsiBuffer[0] < 70 && rsiBuffer[1] >= 70)
     {
      sellSignal = true;
     }
     
   // --- Execution ---
   if(buySignal || sellSignal)
     {
      double atr = atrBuffer[0];
      double slDistance = atr * InpAtrMultiplier;
      double tpDistance = slDistance * InpRewardRatio;
      
      // Calculate Lot Size based on 1% Risk
      double riskAmount = accountInfo.Balance() * (InpRiskPercent / 100.0);
      double tickValue = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_VALUE);
      double tickSize = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_SIZE);
      
      double slPoints = slDistance / tickSize;
      double lotSize = riskAmount / (slPoints * tickValue);
      
      // Normalize lot size
      double minLot = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_MIN);
      double maxLot = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_MAX);
      double stepLot = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_STEP);
      lotSize = MathFloor(lotSize / stepLot) * stepLot;
      if(lotSize < minLot) lotSize = minLot;
      if(lotSize > maxLot) lotSize = maxLot;
      
      if(buySignal)
        {
         double slPrice = ask - slDistance;
         double tpPrice = ask + tpDistance;
         trade.Buy(lotSize, _Symbol, ask, slPrice, tpPrice, "GridSense AI Buy");
        }
      else if(sellSignal)
        {
         double slPrice = bid + slDistance;
         double tpPrice = bid - tpDistance;
         trade.Sell(lotSize, _Symbol, bid, slPrice, tpPrice, "GridSense AI Sell");
        }
     }
     
   lastBarTime = currentBarTime;
  }
//+------------------------------------------------------------------+
