import { price, type Currency } from "./freelanceCatalog";

/* Both regions' prices are in the markup; CSS shows one, keyed off
   html[data-cur], which CURRENCY_SCRIPT sets before first paint. So a
   visitor abroad never sees rupees flash and turn into dollars.

   Each price is two parts: the one-time "from ₹15,000" and, on its own
   smaller line, the running "+ ₹2,000/mo", so a long price never
   squeezes the service name beside it onto two lines. */

type Props = {
  from: number | null | undefined;
  monthly?: number;
  fromUsd?: number;
  monthlyUsd?: number;
};

function Parts({ from, monthly, cur }: { from: number | null | undefined; monthly?: number; cur: Currency }) {
  if (from == null || monthly === undefined) {
    return <span className="price-main">{price(from, monthly, cur)}</span>;
  }
  return (
    <>
      <span className="price-main">{price(from, undefined, cur)}</span>
      <span className="price-sub">{price(null, monthly, cur).replace(/^from /, "+ ")}</span>
    </>
  );
}

export default function Price({ from, monthly, fromUsd, monthlyUsd }: Props) {
  return (
    <>
      <span data-cur-show="inr" className="price">
        <Parts from={from} monthly={monthly} cur="inr" />
      </span>
      <span data-cur-show="usd" className="price">
        <Parts from={fromUsd} monthly={monthlyUsd} cur="usd" />
      </span>
    </>
  );
}

/* India by time zone (Asia/Kolkata, or the older Asia/Calcutta) gets
   India pricing, everyone else International; a choice made with the
   switch wins. */
export const CURRENCY_SCRIPT = `(function(){try{var c=localStorage.getItem("fl-cur");if(c!=="inr"&&c!=="usd"){var z=Intl.DateTimeFormat().resolvedOptions().timeZone||"";c=/^Asia\\/(Kolkata|Calcutta)$/.test(z)?"inr":"usd"}document.documentElement.setAttribute("data-cur",c)}catch(e){}})();`;
