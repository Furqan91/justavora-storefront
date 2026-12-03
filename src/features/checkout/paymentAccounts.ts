import type { BankAccount, PaymentChoice, Wallet } from './types'

/** One way of paying by sending money first, as shown at checkout. */
export interface PaymentAccount {
  id: Exclude<PaymentChoice, 'cod'>
  name: string
  summary: string
  /** What to do first, e.g. "Open your JazzCash app". */
  openStep: string
  /** The number the customer copies into their app. */
  number: string
  numberName: string
  details: string[]
}

/** The accounts the store has switched on, ready to show. */
export function paymentAccounts(options?: { jazzcash?: Wallet; easypaisa?: Wallet; bank?: BankAccount }): PaymentAccount[] {
  const wallet = (id: 'jazzcash' | 'easypaisa', name: string, w?: Wallet): PaymentAccount[] =>
    w?.enabled
      ? [{ id, name, summary: `Send the money from your ${name} app, then enter the transaction ID`, openStep: `Open your ${name} app`, number: w.number, numberName: 'number', details: [`Account title: ${w.title}`] }]
      : []
  const bank = options?.bank
  return [
    ...wallet('jazzcash', 'JazzCash', options?.jazzcash),
    ...wallet('easypaisa', 'Easypaisa', options?.easypaisa),
    ...(bank?.enabled
      ? [{
          id: 'bank' as const,
          name: 'Bank transfer',
          summary: 'Transfer from your bank, then enter the reference number',
          openStep: 'Open your banking app or visit your bank',
          number: bank.iban,
          numberName: 'IBAN',
          details: [`Account title: ${bank.title}`, `Bank: ${bank.bankName}`],
        }]
      : []),
  ]
}
