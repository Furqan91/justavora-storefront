import { useState } from 'react'
import { Icon } from '@/shared/components/Icon'
import { formatPrice } from '@/shared/lib/format'
import type { PaymentAccount } from '../paymentAccounts'

/** How to send money to the store's account, and the box for the transaction ID that proves it. */
export function TransferInstructions({ account, amount }: { account: PaymentAccount; amount: number }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(account.number)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Copying is blocked: the number is on screen to type.
    }
  }

  return (
    <div className="wallet-box">
      <ol>
        <li>{account.openStep} and send <strong>{formatPrice(amount)}</strong> to the account below.</li>
        <li>Check that the account name matches before you send.</li>
        <li>Type the <strong>transaction ID</strong> or reference number from the confirmation, then place your order.</li>
      </ol>
      <div className="wallet-number">
        <span>
          {/* an IBAN is easier to read in groups of four */}
          <strong>{account.id === 'bank' ? account.number.replace(/(.{4})/g, '$1 ').trim() : account.number}</strong>
          {account.details.map((d) => <span key={d} className="small muted wallet-detail">{d}</span>)}
        </span>
        <button type="button" className="btn btn-outline btn-sm" onClick={copy}><Icon name={copied ? 'check' : 'share'} size={15} /> {copied ? 'Copied' : `Copy ${account.numberName}`}</button>
      </div>
      <div className="field">
        <label htmlFor="reference">Transaction ID / reference number</label>
        <input id="reference" name="reference" className="input" required minLength={6} maxLength={40} pattern="[A-Za-z0-9\-]{6,40}" title="Letters and numbers from your confirmation, at least 6" autoComplete="off" />
      </div>
    </div>
  )
}
