import { TransactionMeta } from '@metamask/transaction-controller';
import React from 'react';

import { useTransactionPayToken } from '../../../../hooks/pay/useTransactionPayToken';
import { PayRowsSection } from '../../../rows/pay-rows-section';
import { useConfirmContext } from '../../../../context/confirm';
import { useDappSwapContext } from '../../../../context/dapp-swap';
import { DappSwapComparisonBanner } from '../../dapp-swap-comparison-banner/dapp-swap-comparison-banner';
import { AdvancedDetails } from '../shared/advanced-details/advanced-details';
import { GasFeesSection } from '../shared/gas-fees-section/gas-fees-section';
import { TransactionDetails } from '../shared/transaction-details/transaction-details';
import { TransactionAccountDetails } from '../batch/transaction-account-details';
import { BatchSimulationDetails } from '../batch/batch-simulation-details/batch-simulation-details';
import { EstimatedPointsSection } from '../../../estimated-points';

const BaseTransactionInfo = () => {
  const { currentConfirmation: transactionMeta } =
    useConfirmContext<TransactionMeta>();
  const { isQuotedSwapDisplayedInInfo } = useDappSwapContext();
  const { payToken } = useTransactionPayToken();

  const hasPaymentToken = Boolean(payToken);

  if (!transactionMeta?.txParams) {
    return null;
  }

  return (
    <>
      <DappSwapComparisonBanner />
      {!isQuotedSwapDisplayedInInfo && (
        <>
          <TransactionAccountDetails />
          <BatchSimulationDetails />
          <TransactionDetails />
        </>
      )}
      {!hasPaymentToken && <GasFeesSection />}
      <PayRowsSection />
      <AdvancedDetails />
      <EstimatedPointsSection />
    </>
  );
};

export default BaseTransactionInfo;
