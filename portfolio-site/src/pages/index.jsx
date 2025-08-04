import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSbIhWz6lA9NhcyxlcBInjShaxqYfX8SL_lDzH54bER2OYEmkQnhpUGkOofWTc6LZpQf-6rVrx4gOV9/pub?output=csv";

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    fetch(SHEET_CSV_URL)
      .then((res) => res.text())
      .then((csvText) => {
        const lines = csvText.trim().split("\n").slice(1); // skip header
        const data = lines.map((line) => {
          const [symbol, shares, price, value] = line.split(",");
          return {
            symbol,
            shares: parseFloat(shares),
            price: parseFloat(price),
            value: parseFloat(value),
          };
        });
        setPortfolio(data);
      });
  }, []);

  const totalValue = portfolio.reduce((sum, stock) => sum + stock.value, 0);

  const chartData = [
    { date: "Jul 1", value: 45000 },
    { date: "Jul 15", value: 47000 },
    { date: "Aug 1", value: 48000 },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Michael Rosati's Portfolio</h1>
      <p className="text-gray-600">Investment creator sharing my live stock positions and market outlooks. Updated automatically.</p>

      <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-2">Current Portfolio</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Symbol</TableHead>
                <TableHead>Shares</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {portfolio.map((stock) => (
                <TableRow key={stock.symbol}>
                  <TableCell>{stock.symbol}</TableCell>
                  <TableCell>{stock.shares}</TableCell>
                  <TableCell>${stock.price}</TableCell>
                  <TableCell>${stock.value.toLocaleString()}</TableCell>
                </TableRow>
              ))}
              <TableRow className="font-bold">
                <TableCell>Total</TableCell>
                <TableCell />
                <TableCell />
                <TableCell>${totalValue.toLocaleString()}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-4">Portfolio Value Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
